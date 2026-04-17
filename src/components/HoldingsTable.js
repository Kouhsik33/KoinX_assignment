import React, { useMemo, useState } from 'react';
import { useHoldings } from '../hooks/useHoldings';
import HoldingRow from './HoldingRow';

export default function HoldingsTable() {
  const { holdings, selectedHoldings, allSelected, toggleHolding, toggleSelectAll, loading } = useHoldings();
  const [showAll, setShowAll] = useState(false);

  const visibleHoldings = useMemo(() => {
    if (showAll) return holdings;
    return holdings.slice(0, 6);
  }, [holdings, showAll]);

  if (loading) {
    return (
      <div className="h-64 rounded-[16px] bg-white flex items-center justify-center dark:bg-[#151821] shadow-sm">
        <div className="h-8 w-8 text-blue-500 animate-spin border-4 border-solid border-current border-t-transparent rounded-full"></div>
      </div>
    );
  }

  return (
    <div className="rounded-[16px] bg-white border border-slate-200 dark:bg-[#151821] dark:border-slate-800/80 overflow-hidden shadow-sm">
      <div className="px-6 py-5 pb-4">
        <h2 className="text-[18px] font-bold text-slate-900 dark:text-white">Holdings</h2>
      </div>
      
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse whitespace-nowrap">
          <thead className="bg-[#FAFCFF] dark:bg-[#1A1D27]/80 border-t border-b border-slate-100 dark:border-slate-800/60">
            <tr>
              <th className="p-4 pl-6 font-semibold text-slate-700 dark:text-slate-300 text-[13.5px]">
                <label className="flex items-center gap-4 cursor-pointer w-max">
                  <input
                    type="checkbox"
                    checked={allSelected}
                    onChange={toggleSelectAll}
                    style={{borderRadius: '4px'}}
                    className="h-[18px] w-[18px] rounded-[4px] border-2 border-slate-300 dark:border-slate-600 text-blue-600 focus:ring-blue-500 bg-transparent cursor-pointer"
                  />
                  Asset
                </label>
              </th>
              <th className="p-3 text-center">
                <div className="flex flex-col items-center">
                  <span className="font-semibold text-slate-700 dark:text-slate-300 text-[13.5px] leading-tight">Holdings</span>
                  <span className="text-[11px] text-slate-500 dark:text-slate-400 font-medium leading-tight mt-0.5">Current Market Rate</span>
                </div>
              </th>
              <th className="p-4 text-center font-semibold text-slate-700 dark:text-slate-300 text-[13.5px]">Total Current Value</th>
              <th className="p-4 text-center font-semibold text-slate-700 dark:text-slate-300 text-[13.5px]">Short-term</th>
              <th className="p-4 text-center font-semibold text-slate-700 dark:text-slate-300 text-[13.5px]">Long-Term</th>
              <th className="p-4 pr-6 text-center font-semibold text-slate-700 dark:text-slate-300 text-[13.5px]">Amount to Sell</th>
            </tr>
          </thead>
          <tbody>
            {visibleHoldings.map((holding) => (
              <HoldingRow
                key={holding.coin}
                holding={holding}
                isSelected={Boolean(selectedHoldings[holding.coin])}
                onToggle={toggleHolding}
              />
            ))}
          </tbody>
        </table>
      </div>
      <div className="px-6 py-4 border-t border-slate-100 dark:border-slate-800/60 bg-white dark:bg-[#151821]">
        <button
          className="text-[14px] font-semibold text-blue-600 hover:text-blue-700 dark:text-blue-500 dark:hover:text-blue-400 underline underline-offset-2"
          onClick={() => setShowAll(!showAll)}
        >
          {showAll ? 'Show less' : 'View all'}
        </button>
      </div>
    </div>
  );
}
