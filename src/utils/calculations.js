export const calculateNet = (profits, losses) => profits - losses;

export const calculateRealisedGains = (stcg, ltcg) => {
  return stcg.net + ltcg.net;
};

export const computeHarvestedGains = (baseGains, selectedHoldings) => {
  const selected = Object.values(selectedHoldings);

  const harvestTotals = selected.reduce(
    (acc, holding) => {
      if (holding.stcg.gain >= 0) {
        acc.stcg.profits += holding.stcg.gain;
      } else {
        acc.stcg.losses += Math.abs(holding.stcg.gain);
      }

      if (holding.ltcg.gain >= 0) {
        acc.ltcg.profits += holding.ltcg.gain;
      } else {
        acc.ltcg.losses += Math.abs(holding.ltcg.gain);
      }

      return acc;
    },
    {
      stcg: { profits: 0, losses: 0 },
      ltcg: { profits: 0, losses: 0 },
    }
  );

  const updatedStcg = {
    profits: baseGains.stcg.profits + harvestTotals.stcg.profits,
    losses: baseGains.stcg.losses + harvestTotals.stcg.losses,
    net: calculateNet(baseGains.stcg.profits + harvestTotals.stcg.profits, baseGains.stcg.losses + harvestTotals.stcg.losses),
  };

  const updatedLtcg = {
    profits: baseGains.ltcg.profits + harvestTotals.ltcg.profits,
    losses: baseGains.ltcg.losses + harvestTotals.ltcg.losses,
    net: calculateNet(baseGains.ltcg.profits + harvestTotals.ltcg.profits, baseGains.ltcg.losses + harvestTotals.ltcg.losses),
  };

  return {
    stcg: updatedStcg,
    ltcg: updatedLtcg,
    realised: calculateRealisedGains(updatedStcg, updatedLtcg),
  };
};
