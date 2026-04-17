import { useCallback, useMemo } from 'react';
import { useHarvest } from '../context/HarvestContext';

export const useHoldings = () => {
  const { holdings, selectedHoldings, updateSelection, selectAll, loading } = useHarvest();

  const sortedHoldings = useMemo(() => {
    return [...holdings].sort((a, b) => b.stcg.gain - a.stcg.gain);
  }, [holdings]);

  const allSelected = useMemo(() => {
    return sortedHoldings.length > 0 && sortedHoldings.every((holding) => Boolean(selectedHoldings[holding.coin]));
  }, [selectedHoldings, sortedHoldings]);

  const toggleHolding = useCallback(
    (holding) => {
      const isSelected = Boolean(selectedHoldings[holding.coin]);
      updateSelection(holding, !isSelected);
    },
    [selectedHoldings, updateSelection]
  );

  const toggleSelectAll = useCallback(() => {
    selectAll(!allSelected);
  }, [allSelected, selectAll]);

  return {
    holdings: sortedHoldings,
    selectedHoldings,
    allSelected,
    toggleHolding,
    toggleSelectAll,
    loading,
  };
};
