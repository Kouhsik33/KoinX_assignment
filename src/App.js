import { useState, useEffect } from 'react';
import { HarvestProvider } from './context/HarvestContext';
import { useCapitalGains } from './hooks/useCapitalGains';
import CapitalGainsCard from './components/CapitalGainsCard';
import HoldingsTable from './components/HoldingsTable';

function ChevronUp() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 15l-6-6-6 6"/>
    </svg>
  );
}

function ChevronDown() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M6 9l6 6 6-6"/>
    </svg>
  );
}

function InfoIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-[#3B82F6]">
      <circle cx="12" cy="12" r="10" />
      <path d="M12 16v-4" />
      <path d="M12 8h.01" />
    </svg>
  );
}

function AppShell() {
  const [themeMode, setThemeMode] = useState('dark');
  const { baseCapitalGains, computedCapitalGains, preRealised, savings } = useCapitalGains();
  const [showTooltip, setShowTooltip] = useState(false);
  const [isBannerOpen, setIsBannerOpen] = useState(false);

  useEffect(() => {
    if (themeMode === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [themeMode]);

  const preHarvest = baseCapitalGains || {
    stcg: { profits: 0, losses: 0, net: 0 },
    ltcg: { profits: 0, losses: 0, net: 0 },
  };

  const postHarvest = computedCapitalGains || preHarvest;

  return (
    <div className={`min-h-screen bg-[#F4F7FE] text-slate-900 dark:bg-[#0B0E14] dark:text-[#E2E8F0] font-sans transition-colors duration-200`}>
      <main className="mx-auto max-w-[1200px] px-4 sm:px-6 py-6 md:py-8">
        
        <div className="flex justify-between items-center mb-6">
          <div className="flex items-baseline gap-4 relative">
            <h1 className="text-[26px] font-bold text-slate-900 dark:text-white leading-none tracking-tight">Tax Optimisation</h1>
            
            <div 
              className="relative inline-block"
              onMouseEnter={() => setShowTooltip(true)}
              onMouseLeave={() => setShowTooltip(false)}
            >
              <button type="button" className="text-[14px] font-semibold text-[#2563EB] dark:text-[#3B82F6] underline underline-offset-[3px] decoration-1 hover:opacity-80">How it works?</button>
              
              {showTooltip && (
                <div className="absolute top-[34px] left-[-30px] z-[100] w-[410px] rounded-[10px] border border-slate-700 bg-slate-900 p-[16px] px-[18px] shadow-2xl dark:border-slate-200 dark:bg-white text-left">
                  <div className="absolute -top-[7px] left-[60px] h-[14px] w-[14px] rotate-45 border-l border-t border-slate-700 bg-slate-900 dark:border-slate-200 dark:bg-white content-['']"></div>
                  <div className="relative z-10 text-[14.5px] leading-[1.5] text-slate-200 dark:text-slate-800 font-medium tracking-tight">
                    <p className="flex items-start gap-[5px] mb-1"><span className="opacity-80">&bull;</span> <span>See your capital gains for FY 2024-25 in the left card</span></p>
                    <p className="flex items-start gap-[5px] mb-1"><span className="opacity-80">&bull;</span> <span>Check boxes for assets you plan on selling to reduce your tax liability</span></p>
                    <p className="flex items-start gap-[5px] mb-4"><span className="opacity-80">&bull;</span> <span>Instantly see your updated tax liability in the right card</span></p>
                    
                    <p>
                      <span className="font-bold text-white dark:text-black">Pro tip:</span> Experiment with different combinations of your holdings to optimize your tax liability
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
          
          <button
            onClick={() => setThemeMode(themeMode === 'light' ? 'dark' : 'light')}
            className="px-4 py-2 text-[13px] font-semibold rounded-lg border border-slate-300 dark:border-slate-800 bg-white dark:bg-[#151821] hover:bg-slate-50 dark:hover:bg-[#1c212b] transition"
          >
            {themeMode === 'light' ? 'Dark Mode' : 'Light Mode'}
          </button>
        </div>

        <div className="relative mb-6 rounded-[12px] border border-[#BFDBFE] bg-[#EBF3FF] dark:border-[#20335A] dark:bg-[#1A2542]/40 overflow-hidden">
          <div 
            className="flex justify-between items-center cursor-pointer p-[16px] hover:bg-[#E2EDFF] dark:hover:bg-[#1A2542]/60 transition"
            onClick={() => setIsBannerOpen(!isBannerOpen)}
          >
            <div className="flex items-center gap-3">
              <div className="shrink-0"><InfoIcon /></div>
              <span className="text-[14.5px] text-slate-800 dark:text-slate-200 font-semibold">Important Notes & Disclaimers</span>
            </div>
            <button className="text-[#2563EB] dark:text-[#3B82F6] shrink-0 pointer-events-none">
              {isBannerOpen ? <ChevronUp /> : <ChevronDown />}
            </button>
          </div>
          
          {isBannerOpen && (
            <div className="px-[16px] pb-[20px] pt-1 border-t border-[#BFDBFE]/50 dark:border-[#20335A]/50">
              <div className="text-[13.5px] text-slate-800 dark:text-slate-300 font-medium leading-[1.6]">
                <ul className="list-disc pl-8 space-y-[6px]">
                  <li>Tax-loss harvesting is currently not allowed under Indian tax regulations. Please consult your tax advisor before making any decisions.</li>
                  <li>Tax harvesting does not apply to derivatives or futures. These are handled separately as business income under tax rules.</li>
                  <li>Price and market value data is fetched from Coingecko, not from individual exchanges. As a result, values may slightly differ from the ones on your exchange.</li>
                  <li>Some countries do not have a short-term / long-term bifurcation. For now, we are calculating everything as long-term.</li>
                  <li>Only realized losses are considered for harvesting. Unrealized losses in held assets are not counted.</li>
                </ul>
              </div>
            </div>
          )}
        </div>

        <section className="grid md:grid-cols-2 gap-6 mb-8 mt-4">
          <CapitalGainsCard
            title="Pre Harvesting"
            isBlueTheme={false}
            stcg={preHarvest.stcg}
            ltcg={preHarvest.ltcg}
            realised={preRealised}
            footerLabel="Realised Capital Gains"
          />
          <CapitalGainsCard
            title="After Harvesting"
            isBlueTheme={true}
            stcg={postHarvest.stcg}
            ltcg={postHarvest.ltcg}
            realised={postHarvest.realised ?? 0}
            footerLabel="Effective Capital Gains"
            note={savings > 0 ? `You are going to save upto $ ${Math.round(savings).toLocaleString('en-US')}` : null}
          />
        </section>

        <section>
          <HoldingsTable />
        </section>
        
      </main>
    </div>
  );
}

function App() {
  return (
    <HarvestProvider>
      <AppShell />
    </HarvestProvider>
  );
}

export default App;
