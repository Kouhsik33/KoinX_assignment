import { useHarvest } from '../context/HarvestContext';

export const useCapitalGains = () => {
  const { baseCapitalGains, computedCapitalGains, preRealised, savings, loading } = useHarvest();

  return {
    baseCapitalGains,
    computedCapitalGains,
    preRealised,
    savings,
    loading,
  };
};
