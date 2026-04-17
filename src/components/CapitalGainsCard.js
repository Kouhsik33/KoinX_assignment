import React from 'react';

const formatNum = (value) => {
  return new Intl.NumberFormat('en-US', {
    maximumFractionDigits: 0,
  }).format(value);
};

export default function CapitalGainsCard({ title, isBlueTheme, stcg, ltcg, realised, footerLabel, note }) {
  const containerClass = isBlueTheme
    ? "rounded-[16px] bg-[#2563EB] text-white p-6 shadow-sm flex flex-col justify-between border border-transparent h-full"
    : "rounded-[16px] bg-white border border-slate-200 dark:bg-[#151821] dark:border-slate-800/80 text-slate-900 dark:text-white p-6 shadow-sm flex flex-col justify-between h-full";

  const labelClass = isBlueTheme
    ? "text-blue-100 font-medium text-[15px]"
    : "text-slate-700 dark:text-slate-300 font-medium text-[15px]";

  const valueClass = isBlueTheme
    ? "text-white font-medium text-[15px]"
    : "text-slate-900 dark:text-white font-medium text-[15px]";

  const headerLabelClass = isBlueTheme
    ? "text-blue-100 font-medium text-[15px] text-right"
    : "text-slate-700 dark:text-slate-300 font-medium text-[15px] text-right";

  return (
    <div className={containerClass}>
      <div>
        <h2 className="text-[18px] font-bold mb-8">{title}</h2>

        <div className="grid grid-cols-[1fr_auto_auto] gap-x-12 gap-y-5 mb-10">
          <div></div>
          <div className={headerLabelClass}>Short-term</div>
          <div className={headerLabelClass}>Long-term</div>

          <div className={labelClass}>Profits</div>
          <div className={`${valueClass} text-right`}>$ {formatNum(stcg.profits)}</div>
          <div className={`${valueClass} text-right`}>$ {formatNum(ltcg.profits)}</div>

          <div className={labelClass}>Losses</div>
          <div className={`${valueClass} text-right`}>- $ {formatNum(Math.abs(stcg.losses))}</div>
          <div className={`${valueClass} text-right`}>- $ {formatNum(Math.abs(ltcg.losses))}</div>

          <div className={labelClass}>Net Capital Gains</div>
          <div className={`${valueClass} text-right`}>{stcg.net < 0 ? '- $ ' : '$ '}{formatNum(Math.abs(stcg.net))}</div>
          <div className={`${valueClass} text-right`}>{ltcg.net < 0 ? '- $ ' : '$ '}{formatNum(Math.abs(ltcg.net))}</div>
        </div>
      </div>

      <div className="mt-auto">
        <div className="flex items-center gap-5">
          <span className={`text-[16px] font-bold ${isBlueTheme ? 'text-white' : 'text-slate-900 dark:text-white'}`}>
            {footerLabel}:
          </span>
          <span className="text-[26px] font-bold">
            {realised < 0 ? '- $ ' : '$'}{formatNum(Math.abs(realised))}
          </span>
        </div>

        {note && (
          <div className="flex items-center gap-2 mt-4 text-[14px] font-medium text-[#FFC107]">
            <span>🚀</span>
            <span className="text-[#FFD166]">{note}</span>
          </div>
        )}
      </div>
    </div>
  );
}
