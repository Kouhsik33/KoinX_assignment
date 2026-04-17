import React from 'react';

const formatCurrency = (value) => {
  return new Intl.NumberFormat('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value);
};

const formatAmount = (value) => {
  return new Intl.NumberFormat('en-US', {
    maximumFractionDigits: 5,
  }).format(value);
};

export default function HoldingRow({ holding, isSelected, onToggle }) {
  const currentValue = holding.currentPrice * holding.totalHolding;

  const stcgValueStr = holding.stcg.gain >= 0 
    ? `+$${formatCurrency(Math.abs(holding.stcg.gain))}` 
    : `-$${formatCurrency(Math.abs(holding.stcg.gain))}`;
  const stcgClass = holding.stcg.gain >= 0 
    ? 'text-[#10B981]' 
    : 'text-[#ef4444]';

  const ltcgValueStr = holding.ltcg.gain >= 0 
    ? `+$${formatCurrency(Math.abs(holding.ltcg.gain))}` 
    : `-$${formatCurrency(Math.abs(holding.ltcg.gain))}`;
  const ltcgClass = holding.ltcg.gain >= 0 
    ? 'text-[#10B981]' 
    : 'text-[#ef4444]';

  return (
    <tr className={`border-b border-slate-100 dark:border-slate-800/60 transition-colors relative ${
      isSelected 
        ? 'bg-[#EBF3FF] dark:bg-[#1A2035]' 
        : 'hover:bg-slate-50 dark:hover:bg-[#1c212b]'
    }`}>
      <td className="relative p-4 pl-6 w-[250px]">
        {isSelected && (
          <div className="absolute left-0 top-0 bottom-0 w-[3px] bg-blue-500 rounded-r-sm"></div>
        )}
        <label className="flex items-center gap-4 cursor-pointer">
          <input
            type="checkbox"
            checked={isSelected}
            onChange={() => onToggle(holding)}
            className="h-[18px] w-[18px] rounded-[4px] border-2 border-slate-300 dark:border-slate-600 text-blue-600 focus:ring-blue-500 bg-transparent cursor-pointer"
          />
          <div className="flex items-center gap-3">
            <img src={holding.logo} alt={holding.coin} className="h-8 w-8 object-contain" />
            <div className="flex flex-col">
              <span className="font-semibold text-slate-900 dark:text-slate-100 text-[14.5px] leading-tight">{holding.coinName}</span>
              <span className="text-[13px] text-slate-500 dark:text-slate-400 mt-[2px] font-medium leading-tight">{holding.coin}</span>
            </div>
          </div>
        </label>
      </td>
      
      <td className="p-4 text-center">
        <div className="flex flex-col items-center">
          <span className="font-semibold text-slate-900 dark:text-slate-100 text-[14.5px] leading-tight">{formatAmount(holding.totalHolding)} {holding.coin}</span>
          <span className="text-[12px] text-slate-500 dark:text-slate-400 mt-[2px] font-medium leading-tight">$ {formatCurrency(holding.currentPrice)}/{holding.coin}</span>
        </div>
      </td>
      
      <td className="p-4 text-center">
        <span className="font-semibold text-slate-900 dark:text-slate-100 text-[14.5px]">$ {formatCurrency(currentValue)}</span>
      </td>
      
      <td className="p-4 text-center">
        <div className="flex flex-col items-center">
          <span className={`font-semibold text-[14.5px] leading-tight ${stcgClass}`}>{stcgValueStr}</span>
          <span className="text-[12px] text-slate-500 dark:text-slate-400 mt-[2px] font-medium leading-tight">{formatAmount(holding.stcg.balance)} {holding.coin}</span>
        </div>
      </td>
      
      <td className="p-4 text-center">
        <div className="flex flex-col items-center">
          <span className={`font-semibold text-[14.5px] leading-tight ${ltcgClass}`}>{ltcgValueStr}</span>
          <span className="text-[12px] text-slate-500 dark:text-slate-400 mt-[2px] font-medium leading-tight">{formatAmount(holding.ltcg.balance)} {holding.coin}</span>
        </div>
      </td>
      
      <td className="p-4 pr-6 text-center">
        <span className="font-semibold text-slate-900 dark:text-slate-100 text-[14.5px]">
          {isSelected ? `${formatAmount(holding.totalHolding)} ${holding.coin}` : '-'}
        </span>
      </td>
    </tr>
  );
}
