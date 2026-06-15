import { useState, useEffect, useCallback } from 'react';
import { motion } from 'motion/react';
import { 
  Snowflake, 
  Sparkles, 
  X, 
  Tv2, 
  BookOpen, 
  Settings, 
  HelpCircle,
  ChevronRight,
  Info
} from 'lucide-react';
import { ParticleLayer } from './components/ParticleLayer';
import { PresentationSlide } from './components/PresentationSlide';
import { EffectType } from './types';

export default function App() {
  const [activeEffect, setActiveEffect] = useState<EffectType>(null);
  const [triggerToken, setTriggerToken] = useState<string>('');
  const [timeLeft, setTimeLeft] = useState<number>(0);
  const [logHistory, setLogHistory] = useState<Array<{ time: string; event: string }>>([]);

  // Time logging utility for formal analytics log
  const logEvent = useCallback((event: string) => {
    const now = new Date();
    const timeString = now.toTimeString().split(' ')[0] + '.' + String(now.getMilliseconds()).padStart(3, '0');
    setLogHistory(prev => [{ time: timeString, event }, ...prev.slice(0, 5)]);
  }, []);

  const triggerEffect = (effect: EffectType) => {
    if (!effect) return;
    
    const token = Math.random().toString(36).substring(7);
    setActiveEffect(effect);
    setTriggerToken(token);
    setTimeLeft(5.0);
    logEvent(`Initiated ${effect.toUpperCase()} atmospheric routine (5.0s timer bound).`);
  };

  const cancelEffect = () => {
    setActiveEffect(null);
    setTimeLeft(0);
    logEvent('Active atmospheric routine aborted by user request.');
  };

  // Precise timer countdown effect
  useEffect(() => {
    if (!activeEffect) return;

    const startTime = Date.now();
    const duration = 5000; // Exact 5 seconds runtime state

    const intervalId = setInterval(() => {
      const elapsed = Date.now() - startTime;
      const remaining = Math.max(0, (duration - elapsed) / 1000);
      setTimeLeft(remaining);

      if (remaining <= 0) {
        setActiveEffect(null);
        setTimeLeft(0);
        logEvent(`Routine finished. Clean state recovered.`);
        clearInterval(intervalId);
      }
    }, 40); // 25 frames per second smooth gauge tracking

    return () => clearInterval(intervalId);
  }, [activeEffect, triggerToken, logEvent]);

  // Initial greeting logs
  useEffect(() => {
    logEvent('Atmospheric Control Console initialized.');
  }, [logEvent]);

  return (
    <div className="min-h-screen bg-[#050505] text-slate-200 font-sans flex flex-col relative antialiased overflow-x-hidden">
      
      {/* Background Gradient Spotlights */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
        {/* Dot pattern */}
        <div 
          className="absolute inset-0 opacity-[0.07]" 
          style={{
            backgroundImage: 'radial-gradient(#ffffff 1px, transparent 1px)',
            backgroundSize: '32px 32px'
          }}
        />
        {/* Neon blue and slate blurred lights */}
        <div className="absolute top-[-10%] left-[-10%] w-[60%] h-[50%] bg-blue-900/15 rounded-full blur-[160px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[65%] h-[55%] bg-slate-800/25 rounded-full blur-[160px]" />
        <div className="absolute top-[40%] right-[20%] w-[300px] h-[300px] bg-indigo-950/20 rounded-full blur-[120px]" />
      </div>

      {/* Top Professional Navigation Header */}
      <header className="border-b border-white/10 bg-black/40 backdrop-blur-md sticky top-0 z-30 shadow-xs px-6 py-4">
        <div className="max-w-6xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-white/10 flex items-center justify-center text-white font-serif text-lg font-bold">
              Æ
            </div>
            <div>
              <h1 className="text-base font-bold tracking-tight text-white leading-none">AURA Atmosphere</h1>
              <p className="text-[10px] text-slate-400 font-mono mt-1 tracking-wider uppercase">Environmental Overlay Suite (v1.2.0)</p>
            </div>
          </div>
          <div className="flex items-center gap-5 text-xs font-mono text-slate-400">
            <span className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-blue-500 shadow-[0_0_8px_#3b82f6] inline-block animate-pulse" />
              SYSTEM OPERATIONAL
            </span>
            <span className="text-white/20">|</span>
            <span className="hidden sm:inline">UTC: 2026-06-15</span>
          </div>
        </div>
      </header>

      {/* Main Container Dashboard Grid */}
      <main className="max-w-6xl mx-auto w-full p-6 md:p-10 flex-grow flex flex-col justify-center gap-8 z-10">
        
        {/* Intro Description banner */}
        <div className="bg-white/[0.02] border border-white/10 rounded-2xl p-5 flex flex-col md:flex-row md:items-center justify-between gap-4 backdrop-blur-3xl">
          <div className="flex items-start gap-3">
            <div className="p-2 bg-white/5 border border-white/10 text-white rounded-lg mt-0.5">
              <Sparkles size={16} />
            </div>
            <div>
              <h2 className="text-sm font-semibold text-white">Adaptive Overlay Technology</h2>
              <p className="text-xs text-slate-400 mt-0.5 max-w-xl">
                A formal interface for the activation of medium-scale environmental simulations. Select an aesthetic sequence below to begin.
              </p>
            </div>
          </div>
          <div className="flex gap-2">
            <button className="flex items-center gap-1.5 px-3 py-1.5 border border-white/10 bg-white/5 hover:bg-white text-xs font-medium rounded-lg text-slate-300 hover:text-black transition-all cursor-pointer">
              <BookOpen size={13} />
              Documentation
            </button>
          </div>
        </div>

        {/* Dynamic Canvas & Panel Controls Row */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
          
          {/* Left Column: Controlling Docking Station */}
          <section className="bg-white/[0.02] border border-white/10 rounded-2xl p-6 shadow-2xl backdrop-blur-3xl flex flex-col justify-between gap-6" id="docking-control-station">
            <div>
              <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-4">
                <span className="text-xs font-bold font-mono text-slate-400 uppercase tracking-widest">
                  Control Deck
                </span>
                <span className="px-2 py-0.5 bg-white/5 border border-white/10 rounded text-[10px] font-mono text-slate-300 uppercase">
                  Overlay Manager
                </span>
              </div>

              {/* Functional Interaction Buttons */}
              <div className="flex flex-col gap-4">
                
                {/* BUTTON 1: Snowflakes */}
                <button
                  onClick={() => triggerEffect('snowflakes')}
                  className={`group relative flex items-center gap-4 p-4 rounded-xl border text-left transition-all duration-300 shadow-xs cursor-pointer ${
                    activeEffect === 'snowflakes'
                      ? 'border-sky-400/40 bg-sky-500/10 shadow-sky-950/20 scale-[1.01]'
                      : 'border-white/10 bg-white/5 hover:bg-white hover:text-black hover:border-white transition-all duration-500'
                  }`}
                  id="btn-snowflakes"
                >
                  <div className={`p-3 rounded-lg transition-colors duration-300 ${
                    activeEffect === 'snowflakes' 
                      ? 'bg-sky-500 text-white shadow-md' 
                      : 'bg-white/5 text-slate-300 group-hover:bg-slate-900 group-hover:text-white'
                  }`}>
                    <Snowflake 
                      className={`w-5 h-5 ${activeEffect === 'snowflakes' ? 'animate-spin' : 'group-hover:rotate-45 transition-transform duration-500'}`} 
                      style={{ animationDuration: '8s' }}
                    />
                  </div>
                  <div className="flex-grow">
                    <div className="flex justify-between items-center">
                      <span className={`font-semibold text-sm transition-colors ${activeEffect === 'snowflakes' ? 'text-sky-300' : 'text-white group-hover:text-black'}`}>Snowflakes</span>
                      <ChevronRight size={14} className={`opacity-0 group-hover:opacity-100 transition-all ${activeEffect === 'snowflakes' ? 'text-sky-400' : 'text-black'}`} />
                    </div>
                    <p className={`text-[11px] mt-0.5 transition-colors ${activeEffect === 'snowflakes' ? 'text-sky-100/70' : 'text-slate-400 group-hover:text-slate-700'}`}>Medium winter flakes descending top-to-bottom.</p>
                  </div>
                </button>

                {/* BUTTON 2: Balloons */}
                <button
                  onClick={() => triggerEffect('balloons')}
                  className={`group relative flex items-center gap-4 p-4 rounded-xl border text-left transition-all duration-300 shadow-xs cursor-pointer ${
                    activeEffect === 'balloons'
                      ? 'border-rose-400/40 bg-rose-500/10 shadow-rose-950/20 scale-[1.01]'
                      : 'border-white/10 bg-white/5 hover:bg-white hover:text-black hover:border-white transition-all duration-500'
                  }`}
                  id="btn-balloons"
                >
                  <div className={`p-3 rounded-lg transition-colors duration-300 ${
                    activeEffect === 'balloons' 
                      ? 'bg-rose-500 text-white shadow-md' 
                      : 'bg-white/5 text-slate-300 group-hover:bg-slate-900 group-hover:text-white'
                  }`}>
                    <svg 
                      viewBox="0 0 24 24" 
                      fill="none" 
                      stroke="currentColor" 
                      strokeWidth="2" 
                      className={`w-5 h-5 ${activeEffect === 'balloons' ? 'animate-bounce' : 'group-hover:-translate-y-0.5 transition-transform duration-300'}`}
                    >
                      <ellipse cx="12" cy="9" rx="6" ry="7" fill={activeEffect === 'balloons' ? 'white' : 'transparent'} />
                      <line x1="12" y1="16" x2="12" y2="22" />
                      <polygon points="12,16 10,18 14,18" fill="currentColor" />
                    </svg>
                  </div>
                  <div className="flex-grow">
                    <div className="flex justify-between items-center">
                      <span className={`font-semibold text-sm transition-colors ${activeEffect === 'balloons' ? 'text-rose-300' : 'text-white group-hover:text-black'}`}>Balloons</span>
                      <ChevronRight size={14} className={`opacity-0 group-hover:opacity-100 transition-all ${activeEffect === 'balloons' ? 'text-rose-400' : 'text-black'}`} />
                    </div>
                    <p className={`text-[11px] mt-0.5 transition-colors ${activeEffect === 'balloons' ? 'text-rose-100/70' : 'text-slate-400 group-hover:text-slate-700'}`}>Ambiance floating balloons ascending bottom-to-top.</p>
                  </div>
                </button>

              </div>
            </div>

            {/* Countdown / Utility Console Display */}
            <div className="border-t border-white/10 pt-5 space-y-4">
              
              {/* Dynamic Overlay Status Progress */}
              {activeEffect ? (
                <div className="space-y-2">
                  <div className="flex justify-between text-xs font-mono">
                    <span className="text-slate-400 uppercase">RUNNING: {activeEffect}</span>
                    <span className="text-white font-bold">{timeLeft.toFixed(2)}s</span>
                  </div>
                  <div className="w-full bg-white/5 h-1.5 rounded-full overflow-hidden border border-white/5">
                    <motion.div 
                      className={`h-full ${activeEffect === 'snowflakes' ? 'bg-sky-400' : 'bg-rose-400'}`}
                      initial={{ width: '100%' }}
                      animate={{ width: '0%' }}
                      transition={{ duration: timeLeft, ease: 'linear' }}
                      key={`${activeEffect}-${triggerToken}`} // Force progress reset
                    />
                  </div>
                  <button 
                    onClick={cancelEffect}
                    className="w-full py-2 bg-white/5 hover:bg-rose-950/20 border border-white/10 rounded-lg text-slate-300 text-xs font-mono font-medium flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                  >
                    <X size={12} />
                    ABORT SIMULATION
                  </button>
                </div>
              ) : (
                <div className="p-3 bg-white/[0.01] border border-white/5 rounded-xl flex items-start gap-2.5 text-slate-400">
                  <Info size={14} className="text-slate-400 mt-0.5 flex-shrink-0" />
                  <p className="text-[11px] leading-relaxed">
                    Select an item above. A live 5-second particle simulation overlay will initialize over the sandbox and global viewport.
                  </p>
                </div>
              )}

              {/* Professional Logging Terminal widget */}
              <div className="p-3 bg-black/40 border border-white/10 text-slate-300 rounded-xl font-mono text-[10px] space-y-1.5 shadow-inner">
                <div className="flex justify-between border-b border-white/5 pb-1 mb-1 text-slate-500 font-semibold tracking-wider uppercase text-[9px]">
                  <span>System Console Log</span>
                  <span>Active</span>
                </div>
                {logHistory.length === 0 ? (
                  <div className="text-slate-500 italic">No operations recorded.</div>
                ) : (
                  logHistory.map((log, index) => (
                    <div key={index} className="flex gap-2">
                      <span className="text-indigo-400">{log.time}</span>
                      <span className="text-emerald-400">&gt;&gt;</span>
                      <span className="text-slate-300 truncate max-w-[190px]">{log.event}</span>
                    </div>
                  ))
                )}
              </div>
            </div>

          </section>

          {/* Right Column: Interactive Presentation Sandbox */}
          <section className="lg:col-span-2 flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Tv2 size={16} className="text-slate-400" />
                <span className="text-xs font-bold font-mono text-slate-400 uppercase tracking-wider">
                  Presentation Slide Preview Sandbox
                </span>
              </div>
              <div className="flex items-center gap-1.5 text-[10px] font-mono text-slate-400 bg-white/5 px-2 py-0.5 rounded border border-white/10">
                <span>PORT 3000</span>
                <span className="w-1 h-1 rounded-full bg-emerald-400" />
                <span>CANVAS</span>
              </div>
            </div>

            {/* Sandbox Container Housing Particle Slide */}
            <div className="relative rounded-2xl p-1.5 bg-white/[0.01] border border-white/10 shadow-2xl backdrop-blur-3xl">
              <PresentationSlide activeEffect={activeEffect} timeLeft={timeLeft} />
            </div>

            <p className="text-[11px] text-slate-500 text-center italic mt-1">
              Note: Triggering dynamic effects overlays full screen so you can witness falling/floating across the entire workspace.
            </p>
          </section>

        </div>

      </main>

      {/* Primary Floating Particle Canvas overlays whole screen */}
      <ParticleLayer activeEffect={activeEffect} triggerToken={triggerToken} />

      {/* Footnote */}
      <footer className="border-t border-white/10 bg-black/25 py-6 px-6 mt-12 text-slate-500 text-center text-xs">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-3">
          <p>© 2026 AURA Simulation Lab. All rights reserved.</p>
          <div className="flex items-center gap-4 text-xs font-mono font-medium">
            <a href="#" className="hover:text-slate-300 transition-colors">POLICIES</a>
            <span>•</span>
            <a href="#" className="hover:text-slate-300 transition-colors">SETTINGS</a>
            <span>•</span>
            <a href="#" className="hover:text-slate-300 transition-colors flex items-center gap-1">
              <HelpCircle size={12} /> STATUS
            </a>
          </div>
        </div>
      </footer>

    </div>
  );
}

