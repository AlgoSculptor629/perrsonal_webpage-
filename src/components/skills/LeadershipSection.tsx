'use client';

import { Leadership } from '@/types';
import { Users, HeartHandshake, Sparkles } from 'lucide-react';

interface LeadershipSectionProps {
  leadership: Leadership[];
}

export function LeadershipSection({ leadership }: LeadershipSectionProps) {
  if (!leadership || leadership.length === 0) return null;

  return (
    <div className="glass-panel p-6 sm:p-8 rounded-2xl border border-white/[0.08] mt-8">
      <div className="flex items-center justify-between pb-6 mb-6 border-b border-white/[0.08]">
        <div>
          <span className="text-xs font-mono uppercase tracking-widest text-emerald-400 font-semibold block mb-1">
            Community & Impact
          </span>
          <h3 className="text-xl sm:text-2xl font-display font-bold text-white">
            Leadership & Initiatives
          </h3>
        </div>
        <Users className="w-6 h-6 text-emerald-400" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {leadership.map((item) => (
          <div
            key={item.id}
            className="p-5 rounded-xl glass-card border border-white/[0.08] flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center gap-2 mb-1.5">
                <HeartHandshake className="w-4 h-4 text-emerald-400" />
                <h4 className="text-sm font-display font-bold text-white">
                  {item.role}
                </h4>
              </div>

              <div className="text-xs font-mono text-zinc-400 mb-3">
                {item.organization}
              </div>

              <p className="text-xs sm:text-sm text-zinc-300 mb-4 leading-relaxed">
                {item.description}
              </p>
            </div>

            <div className="p-3 rounded-lg bg-emerald-950/20 border border-emerald-500/20 text-xs font-mono text-emerald-300 flex items-center gap-2">
              <Sparkles className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
              <span>{item.impact_stats}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
