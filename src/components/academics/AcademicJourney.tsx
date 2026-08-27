'use client';

import { useState } from 'react';
import { Semester } from '@/types';
import { GraduationCap, TrendingUp, BookOpen, Award, CheckCircle2, ChevronRight } from 'lucide-react';

interface AcademicJourneyProps {
  semesters: Semester[];
}

export function AcademicJourney({ semesters }: AcademicJourneyProps) {
  const [selectedSemId, setSelectedSemId] = useState<string>(
    semesters.length > 0 ? semesters[semesters.length - 1].id : ''
  );

  const selectedSem = semesters.find((s) => s.id === selectedSemId) || semesters[0];

  return (
    <section id="journey" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-12">
          <div className="flex items-center gap-2 mb-2">
            <GraduationCap className="w-4 h-4 text-cyan-400" />
            <span className="text-xs font-mono font-bold tracking-widest uppercase text-cyan-400">
              Rigorous Engineering Foundations
            </span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-display font-bold text-white mb-4">
            Academic Progression
          </h2>
          <p className="text-sm sm:text-base text-zinc-400 leading-relaxed">
            Demonstrating sustained academic rigor with a continuous upward trajectory from 8.59 to <strong className="text-cyan-300">9.85 SPI</strong> at Laxmi Institute of Technology, Vapi.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Interactive Visual Trajectory HUD */}
          <div className="lg:col-span-6 glass-panel p-6 sm:p-8 rounded-2xl border border-white/[0.08]">
            <div className="flex items-center justify-between pb-6 mb-6 border-b border-white/[0.08]">
              <div className="flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-emerald-400" />
                <span className="text-xs font-mono font-bold uppercase text-zinc-300">
                  Semester Performance Index (SPI) Curve
                </span>
              </div>
              <span className="text-xs font-mono text-emerald-400 font-semibold bg-emerald-500/10 px-2.5 py-0.5 rounded-full border border-emerald-500/20">
                +1.26 Point Acceleration
              </span>
            </div>

            {/* Custom Interactive Telemetry Bar Graph */}
            <div className="space-y-4 mb-6">
              {semesters.map((sem) => {
                const isSelected = sem.id === selectedSemId;
                const percentage = ((sem.spi - 7.0) / (10.0 - 7.0)) * 100;

                return (
                  <div
                    key={sem.id}
                    onClick={() => setSelectedSemId(sem.id)}
                    className={`p-3.5 rounded-xl border transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-cyan-500/10 border-cyan-500/40 shadow-lg shadow-cyan-500/10'
                        : 'bg-white/[0.02] border-white/[0.06] hover:bg-white/[0.05]'
                    }`}
                  >
                    <div className="flex items-center justify-between text-xs font-mono mb-2">
                      <span className={`font-semibold ${isSelected ? 'text-cyan-300' : 'text-zinc-300'}`}>
                        Semester {sem.sem_number} ({sem.academic_year})
                      </span>
                      <span className={`font-bold text-sm ${isSelected ? 'text-cyan-400' : 'text-zinc-200'}`}>
                        {sem.spi.toFixed(2)} SPI
                      </span>
                    </div>

                    {/* Progress Fill Bar */}
                    <div className="w-full h-2 rounded-full bg-black/40 overflow-hidden border border-white/[0.05]">
                      <div
                        className={`h-full rounded-full transition-all duration-700 ${
                          sem.sem_number === 4
                            ? 'bg-gradient-to-r from-cyan-400 to-emerald-400'
                            : 'bg-gradient-to-r from-blue-500 to-cyan-400'
                        }`}
                        style={{ width: `${Math.min(Math.max(percentage, 20), 100)}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="p-3 rounded-lg bg-black/30 border border-white/[0.05] text-[11px] font-mono text-zinc-400 flex items-center gap-2">
              <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
              <span>Click on any semester above to inspect verified coursework and academic highlights.</span>
            </div>
          </div>

          {/* Right Column: Detailed Coursework Breakdown for Selected Semester */}
          {selectedSem && (
            <div className="lg:col-span-6 glass-card p-6 sm:p-8 rounded-2xl border border-cyan-500/20 animate-fade-in">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-4 mb-4 border-b border-white/[0.08]">
                <div>
                  <span className="text-xs font-mono text-cyan-400 font-bold uppercase">
                    Semester {selectedSem.sem_number} Telemetry
                  </span>
                  <h3 className="text-2xl font-display font-bold text-white">
                    {selectedSem.spi.toFixed(2)} SPI
                  </h3>
                </div>
                <div className="text-right">
                  <span className="text-xs font-mono text-zinc-400 block">Academic Period</span>
                  <span className="text-xs font-mono text-zinc-200 font-semibold">{selectedSem.academic_year}</span>
                </div>
              </div>

              {/* Highlights */}
              {selectedSem.highlights && (
                <div className="mb-6 p-3.5 rounded-xl bg-cyan-950/20 border border-cyan-500/20">
                  <span className="text-[10px] font-mono uppercase text-cyan-400 font-bold tracking-wider block mb-1">
                    Academic Focus & Highlights
                  </span>
                  <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
                    {selectedSem.highlights}
                  </p>
                </div>
              )}

              {/* Coursework List */}
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <BookOpen className="w-4 h-4 text-zinc-400" />
                  <h4 className="text-xs font-mono uppercase tracking-wider text-zinc-300 font-semibold">
                    Key Coursework Completed
                  </h4>
                </div>

                <div className="flex flex-wrap gap-2">
                  {selectedSem.courses.map((course, idx) => (
                    <div
                      key={idx}
                      className="px-3 py-1.5 rounded-lg bg-white/[0.04] border border-white/[0.08] text-xs font-mono text-zinc-300 flex items-center gap-1.5"
                    >
                      <ChevronRight className="w-3 h-3 text-cyan-400" />
                      <span>{course}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-8 pt-4 border-t border-white/[0.06] flex items-center justify-between text-[11px] font-mono text-zinc-500">
                <span>Degree: B.E. CSE</span>
                <span>Institution: Laxmi Institute of Tech, Vapi</span>
              </div>
            </div>
          )}

        </div>
      </div>
    </section>
  );
}
