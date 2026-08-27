'use client';

import { Certification } from '@/types';
import { Award, ExternalLink, CheckCircle2 } from 'lucide-react';

interface CertificationsSectionProps {
  certifications: Certification[];
}

export function CertificationsSection({ certifications }: CertificationsSectionProps) {
  return (
    <div className="glass-panel p-6 sm:p-8 rounded-2xl border border-white/[0.08]">
      <div className="flex items-center justify-between pb-6 mb-6 border-b border-white/[0.08]">
        <div>
          <span className="text-xs font-mono uppercase tracking-widest text-purple-400 font-semibold block mb-1">
            Verified Credentials
          </span>
          <h3 className="text-xl sm:text-2xl font-display font-bold text-white">
            Industry & Academic Certifications
          </h3>
        </div>
        <Award className="w-6 h-6 text-purple-400" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {certifications.map((cert) => (
          <div
            key={cert.id}
            className="p-5 rounded-xl glass-card border border-white/[0.08] hover:border-purple-500/30 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-start justify-between gap-2 mb-2">
                <h4 className="text-sm font-display font-bold text-white leading-snug">
                  {cert.title}
                </h4>
                <span className="text-[11px] font-mono text-purple-300 bg-purple-500/10 border border-purple-500/20 px-2 py-0.5 rounded shrink-0">
                  {cert.issue_year}
                </span>
              </div>

              <div className="text-xs font-mono text-cyan-400 mb-3">
                {cert.issuer}
              </div>

              {/* Skills covered */}
              {cert.skills_covered && cert.skills_covered.length > 0 && (
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {cert.skills_covered.map((skill, idx) => (
                    <span
                      key={idx}
                      className="text-[10px] font-mono text-zinc-400 bg-white/[0.03] border border-white/[0.06] px-2 py-0.5 rounded"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              )}
            </div>

            {cert.credential_url && (
              <div className="pt-3 border-t border-white/[0.05] mt-auto">
                <a
                  href={cert.credential_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[11px] font-mono text-zinc-400 hover:text-cyan-300 transition-colors"
                >
                  <ExternalLink className="w-3 h-3" />
                  <span>Verify Credential</span>
                </a>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
