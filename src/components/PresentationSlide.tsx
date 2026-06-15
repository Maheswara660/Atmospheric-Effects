/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { Sparkles, TrendingUp, Users, Presentation, ShieldCheck } from 'lucide-react';
import { EffectType } from '../types';

interface PresentationProps {
  activeEffect: EffectType;
  timeLeft: number;
}

export function PresentationSlide({ activeEffect, timeLeft }: PresentationProps) {
  return (
    <div 
      className="relative w-full h-[480px] bg-white/[0.02] backdrop-blur-3xl border border-white/10 rounded-2xl shadow-2xl overflow-hidden flex flex-col justify-between p-8"
      id="presentation-slide-deck"
    >
      {/* Background elegant premium grid pattern */}
      <div 
        className="absolute inset-0 opacity-10 pointer-events-none" 
        style={{
          backgroundImage: 'radial-gradient(#ffffff 0.5px, transparent 0.5px)',
          backgroundSize: '24px 24px'
        }}
      />

      {/* Slide Header */}
      <div className="relative flex justify-between items-start border-b border-white/10 pb-5 z-10">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="px-2 py-0.5 bg-white/5 border border-white/10 rounded text-[10px] font-mono font-medium tracking-wider text-slate-300 uppercase">
              Corporate Keynote
            </span>
            <span className="text-slate-600 font-mono text-[11px]">•</span>
            <span className="text-slate-400 font-mono text-[11px] tracking-wide">CONFIDENTIAL</span>
          </div>
          <h2 className="text-2xl font-light font-serif tracking-tight text-white">
            Next-Gen <span className="italic text-slate-300">Atmospheric</span> Interactivity
          </h2>
          <p className="text-xs text-slate-400 mt-1 font-light">
            Evaluating performance standards for real-time presentation graphics and dynamic overlays.
          </p>
        </div>
        
        {/* Animated Active Banner */}
        <div className="flex items-center gap-2 h-8">
          {activeEffect ? (
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className={`flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium border ${
                activeEffect === 'snowflakes' 
                  ? 'bg-sky-500/10 border-sky-400/30 text-sky-300' 
                  : 'bg-rose-500/10 border-rose-400/30 text-rose-300'
              }`}
            >
              <div className={`w-2 h-2 rounded-full animate-ping ${
                activeEffect === 'snowflakes' ? 'bg-sky-400' : 'bg-rose-400'
              }`} />
              <span className="font-mono tracking-wide uppercase">
                {activeEffect}: {timeLeft.toFixed(1)}s
              </span>
            </motion.div>
          ) : (
            <div className="flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium bg-white/5 border border-white/10 text-slate-400">
              <div className="w-1.5 h-1.5 rounded-full bg-slate-500" />
              <span className="font-mono tracking-wide uppercase text-[10px]">OVERLAY: INACTIVE</span>
            </div>
          )}
        </div>
      </div>

      {/* Main Slide Content / Grid Layout */}
      <div className="relative grid grid-cols-3 gap-6 my-auto z-10">
        
        {/* Card 1 */}
        <motion.div 
          whileHover={{ y: -3 }}
          className="bg-white/[0.03] backdrop-blur-md p-5 rounded-xl border border-white/5 hover:border-white/15 hover:bg-white/[0.05] shadow-lg flex flex-col justify-between min-h-[160px] transition-colors"
          id="slide-card-1"
        >
          <div className="flex justify-between items-center">
            <div className="p-2 bg-indigo-500/10 text-indigo-300 rounded-lg border border-indigo-500/15">
              <TrendingUp size={18} />
            </div>
            <span className="text-[10px] text-emerald-300 bg-emerald-500/10 px-1.5 py-0.5 rounded font-mono font-medium border border-emerald-500/15">
              +14.8% YoY
            </span>
          </div>
          <div>
            <span className="text-2xl font-semibold font-sans text-white tracking-tight">
              98.4K
            </span>
            <p className="text-[10px] font-medium text-slate-400 mt-1 uppercase tracking-wider">
              Simulation Immersions
            </p>
          </div>
        </motion.div>

        {/* Card 2 */}
        <motion.div 
          whileHover={{ y: -3 }}
          className="bg-white/[0.03] backdrop-blur-md p-5 rounded-xl border border-white/5 hover:border-white/15 hover:bg-white/[0.05] shadow-lg flex flex-col justify-between min-h-[160px] transition-colors"
          id="slide-card-2"
        >
          <div className="flex justify-between items-center">
            <div className="p-2 bg-emerald-500/10 text-emerald-300 rounded-lg border border-emerald-500/15">
              <Users size={18} />
            </div>
            <span className="text-[10px] text-sky-300 bg-sky-500/10 px-1.5 py-0.5 rounded font-mono font-medium border border-sky-500/15">
              Global reach
            </span>
          </div>
          <div>
            <span className="text-2xl font-semibold font-sans text-white tracking-tight">
              4.92 / 5.0
            </span>
            <p className="text-[10px] font-medium text-slate-400 mt-1 uppercase tracking-wider">
              Presenter Engagement
            </p>
          </div>
        </motion.div>

        {/* Card 3 */}
        <motion.div 
          whileHover={{ y: -3 }}
          className="bg-white/[0.03] backdrop-blur-md p-5 rounded-xl border border-white/5 hover:border-white/15 hover:bg-white/[0.05] shadow-lg flex flex-col justify-between min-h-[160px] transition-colors"
          id="slide-card-3"
        >
          <div className="flex justify-between items-center">
            <div className="p-2 bg-purple-500/10 text-purple-300 rounded-lg border border-purple-500/15">
              <ShieldCheck size={18} />
            </div>
            <span className="text-[10px] text-purple-300 bg-purple-500/10 px-1.5 py-0.5 rounded font-mono font-medium border border-purple-500/15">
              Verified Stable
            </span>
          </div>
          <div>
            <span className="text-2xl font-semibold font-sans text-white tracking-tight">
              &lt; 5.2 ms
            </span>
            <p className="text-[10px] font-medium text-slate-400 mt-1 uppercase tracking-wider">
              Render Latency
            </p>
          </div>
        </motion.div>

      </div>

      {/* Slide Footer */}
      <div className="relative flex justify-between items-center border-t border-white/10 pt-4 text-xs text-slate-400 font-mono z-10">
        <div className="flex items-center gap-2">
          <Presentation size={14} className="text-slate-400" />
          <span>Section 4: Atmospheric Layer Engagements</span>
        </div>
        <div>
          <span>Slide 12 of 24</span>
        </div>
      </div>
    </div>
  );
}
