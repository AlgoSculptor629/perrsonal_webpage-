'use client';

import { useState } from 'react';
import confetti from 'canvas-confetti';
import { Send, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';

export function ContactForm() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || 'Failed to submit form.');
      }

      setSuccess(true);
      setFormData({ name: '', email: '', message: '' });

      // Trigger celebratory confetti
      try {
        confetti({
          particleCount: 70,
          spread: 60,
          origin: { y: 0.8 },
          colors: ['#38BDF8', '#A855F7', '#00E5FF'],
        });
      } catch {
        // Safe fallback if canvas is blocked
      }
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'An unexpected error occurred. Please try emailing directly.';
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="glass-card p-6 sm:p-8 rounded-2xl border border-white/[0.08]">
      <h3 className="text-xl font-display font-bold text-white mb-2">
        Send a Direct Message
      </h3>
      <p className="text-xs text-zinc-400 mb-6">
        Recruiter inquiries, collaboration offers, or internship discussions welcome.
      </p>

      {success ? (
        <div className="p-6 rounded-xl bg-emerald-950/20 border border-emerald-500/30 text-center animate-fade-in">
          <CheckCircle2 className="w-10 h-10 text-emerald-400 mx-auto mb-3" />
          <h4 className="text-base font-display font-bold text-white mb-1">
            Message Dispatched!
          </h4>
          <p className="text-xs text-zinc-300 mb-4">
            Thank you for reaching out. Aryan will respond to your email as soon as possible.
          </p>
          <button
            onClick={() => setSuccess(false)}
            className="px-4 py-2 rounded-lg text-xs font-mono text-cyan-300 bg-cyan-500/10 border border-cyan-500/30 hover:bg-cyan-500/20 transition-colors"
          >
            Send Another Message
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          {error && (
            <div className="p-3 rounded-lg bg-red-950/30 border border-red-500/30 text-xs font-mono text-red-300 flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <div>
            <label htmlFor="name" className="block text-xs font-mono text-zinc-300 uppercase mb-1.5">
              Your Name / Organization
            </label>
            <input
              id="name"
              type="text"
              required
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              placeholder="e.g. Sarah Jenkins (Tech Recruiter)"
              className="w-full px-4 py-2.5 rounded-xl bg-black/40 border border-white/[0.1] focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 text-sm text-white placeholder-zinc-500 outline-none transition-all"
            />
          </div>

          <div>
            <label htmlFor="email" className="block text-xs font-mono text-zinc-300 uppercase mb-1.5">
              Your Email Address
            </label>
            <input
              id="email"
              type="email"
              required
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              placeholder="e.g. sjenkins@company.com"
              className="w-full px-4 py-2.5 rounded-xl bg-black/40 border border-white/[0.1] focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 text-sm text-white placeholder-zinc-500 outline-none transition-all"
            />
          </div>

          <div>
            <label htmlFor="message" className="block text-xs font-mono text-zinc-300 uppercase mb-1.5">
              Message Content
            </label>
            <textarea
              id="message"
              required
              rows={4}
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              placeholder="Hi Aryan, we are hiring for Summer 2025/2026 AI/ML and Software Engineering interns..."
              className="w-full px-4 py-2.5 rounded-xl bg-black/40 border border-white/[0.1] focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 text-sm text-white placeholder-zinc-500 outline-none transition-all resize-none"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-semibold text-xs font-mono uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg shadow-cyan-500/20 disabled:opacity-50 transition-all cursor-pointer"
          >
            {loading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Transmitting...</span>
              </>
            ) : (
              <>
                <Send className="w-4 h-4" />
                <span>Transmit Message</span>
              </>
            )}
          </button>
        </form>
      )}
    </div>
  );
}
