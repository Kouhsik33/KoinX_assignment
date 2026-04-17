import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { getCapitalGains, getHoldings } from '../services/mockApi';
import { calculateRealisedGains, computeHarvestedGains } from '../utils/calculations';

const HarvestContext = createContext(null);

const STORAGE_KEY = 'tax-harvest-selected-holdings';

export const HarvestProvider = ({ children }) => {
  const [holdings, setHoldings] = useState([]);
  const [selectedHoldings, setSelectedHoldings] = useState({});
  const [baseCapitalGains, setBaseCapitalGains] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        setSelectedHoldings(JSON.parse(saved));
      } catch (error) {
        console.warn('Could not restore selected holdings', error);
      }
    }
  }, []);

  useEffect(() => {
    setLoading(true);
    Promise.all([getHoldings(), getCapitalGains()])
      .then(([holdingsData, capitalGainsData]) => {
        setHoldings(holdingsData);
        setBaseCapitalGains(capitalGainsData);
      })
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(selectedHoldings));
  }, [selectedHoldings]);

  const updateSelection = useCallback((holding, isSelected) => {
    setSelectedHoldings((current) => {
      const next = { ...current };
      if (isSelected) {
        next[holding.coin] = holding;
      } else {
        delete next[holding.coin];
      }
      return next;
    });
  }, []);

  const selectAll = useCallback(
    (enabled) => {
      setSelectedHoldings(() => {
        if (!enabled) {
          return {};
        }

        return holdings.reduce((acc, holding) => {
          acc[holding.coin] = holding;
          return acc;
        }, {});
      });
    },
    [holdings]
  );

  const computedCapitalGains = useMemo(() => {
    if (!baseCapitalGains) {
      return null;
    }

    return computeHarvestedGains(baseCapitalGains, selectedHoldings);
  }, [baseCapitalGains, selectedHoldings]);

  const preRealised = useMemo(() => {
    if (!baseCapitalGains) {
      return 0;
    }

    return calculateRealisedGains(baseCapitalGains.stcg, baseCapitalGains.ltcg);
  }, [baseCapitalGains]);

  const savings = useMemo(() => {
    if (!computedCapitalGains) {
      return 0;
    }

    const delta = preRealised - computedCapitalGains.realised;
    return delta > 0 ? delta : 0;
  }, [computedCapitalGains, preRealised]);

  return (
    <HarvestContext.Provider
      value={{
        holdings,
        selectedHoldings,
        baseCapitalGains,
        computedCapitalGains,
        loading,
        updateSelection,
        selectAll,
        savings,
        preRealised,
      }}
    >
      {children}
    </HarvestContext.Provider>
  );
};

export const useHarvest = () => {
  const context = useContext(HarvestContext);
  if (!context) {
    throw new Error('useHarvest must be used within HarvestProvider');
  }
  return context;
};
