'use client';

import { CurrentStatusItem } from '@/types';
import { Hammer, BookOpen, Compass, Target, Sparkles, Activity } from 'lucide-react';

interface CurrentlySectionProps {
  statusItems: CurrentStatusItem[];
}

export function CurrentlySection({ statusItems }: CurrentlySectionProps) {
  const activeItems = statusItems.filter((i) => i.is_active);
  if (activeItems.length === 0) return null;

  const getCategoryConfig = (cat: string) => {
    switch (cat) {
      case 'building':
        return {
          icon: Hammer,
          label: 'Currently Building',
          badgeColor: 'text-cyan-400 bg-cyan-500/10 border-cyan-500/30',
          borderColor: 'hover:border-cyan-500/40',
        };
      case 'learning':
        return {
          icon: BookOpen,
          label: 'Currently Learning',
          badgeColor: 'text-purple-400 bg-purple-500/10 border-purple-500/30',
          borderColor: 'hover:border-purple-500/40',
        };
      case 'exploring':
        return {
          icon: Compass,
          label: 'Currently Exploring',
          badgeColor: 'text-amber-400 bg-amber-500/10 border-amber-500/30',
          borderColor: 'hover:border-amber-500/40',
        };
      case 'targeting':
        return {
          icon: Target,
          label: 'Targeting Roles',
          badgeColor: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/30',
          borderColor: 'hover:border-emerald-500/40',
        };
      default:
        return {
          icon: Activity,
          label: 'Active Focus',
          badgeColor: 'text-zinc-400 bg-zinc-500/10 border-zinc-500/30',
          borderColor: 'hover:border-white/20',
        };
    }
  };

  return (
    <section className="py-12 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="glass-panel p-6 sm:p-8 rounded-2xl border border-white/[0.08]">
          <div className="flex items-center gap-2 mb-6">
            <Activity className="w-4 h-4 text-cyan-400 animate-pulse" />
            <h3 className="text-xs font-mono font-bold tracking-widest uppercase text-cyan-400">
              Live State & Engineering Horizon
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {activeItems.map((item) => {
              const cfg = getCategoryConfig(item.category);
              const Icon = cfg.icon;

              return (
                <div
                  key={item.id}
                  className={`p-5 rounded-xl glass-card border border-white/[0.08] ${cfg.borderColor} flex flex-col justify-between`}
                >
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-mono font-semibold border ${cfg.badgeColor}`}>
                        <Icon className="w-3 h-3" />
                        <span>{cfg.label}</span>
                      </span>
                    </div>

                    <h4 className="text-sm font-display font-bold text-white mb-2">
                      {item.title}
                    </h4>

                    <p className="text-xs text-zinc-400 leading-relaxed">
                      {item.description}
                    </p>
                  </div>

                  {item.tag && (
                    <div className="mt-4 pt-3 border-t border-white/[0.05]">
                      <span className="text-[10px] font-mono text-zinc-500">
                        #{item.tag}
                      </span>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
