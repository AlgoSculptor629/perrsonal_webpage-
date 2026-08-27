'use client';

import { useState, useEffect } from 'react';
import { ContactMessage } from '@/types';
import { createClient } from '@/lib/supabase/client';
import { Mail, Trash2, CheckCircle2, Inbox, ArrowUpRight, Clock } from 'lucide-react';

export default function AdminMessagesPage() {
  const [messages, setMessages] = useState<ContactMessage[]>([
    {
      id: 'msg-sample-1',
      name: 'Priya Sharma (Tech Hiring Lead)',
      email: 'priya.sharma@talentcraft.io',
      message: 'Hi Aryan, we came across your AI Study Sculptor project and were really impressed with your 9.85 Sem 4 SPI. We would love to discuss an AI/ML Internship for Summer 2025.',
      created_at: new Date().toISOString(),
      read: false,
    },
  ]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadMessages();
  }, []);

  const loadMessages = async () => {
    const supabase = createClient();
    if (supabase) {
      try {
        const { data, error } = await supabase
          .from('messages')
          .select('*')
          .order('created_at', { ascending: false });
        if (data && data.length > 0 && !error) {
          setMessages(data);
        }
      } catch (err) {
        console.error('Supabase load messages error:', err);
      }
    }
  };

  const handleDelete = async (id?: string) => {
    if (!id) return;
    const supabase = createClient();
    if (supabase) {
      try {
        await supabase.from('messages').delete().eq('id', id);
      } catch (err) {
        console.error('Delete message error:', err);
      }
    }
    setMessages((prev) => prev.filter((m) => m.id !== id));
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between pb-6 border-b border-white/[0.08]">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Mail className="w-4 h-4 text-cyan-400" />
            <span className="text-xs font-mono text-zinc-400 uppercase tracking-widest">
              Communications
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-display font-bold text-white">
            Recruiter & Visitor Inbox
          </h1>
        </div>
      </div>

      <div className="space-y-4">
        {messages.length === 0 ? (
          <div className="p-12 text-center glass-panel rounded-2xl border border-white/[0.08]">
            <Inbox className="w-12 h-12 text-zinc-600 mx-auto mb-3" />
            <h3 className="text-base font-display font-bold text-white mb-1">No Inquiries Yet</h3>
            <p className="text-xs font-mono text-zinc-400">
              When recruiters submit the contact form, their messages will appear here.
            </p>
          </div>
        ) : (
          messages.map((msg) => (
            <div
              key={msg.id}
              className="p-6 rounded-2xl glass-panel border border-white/[0.08] flex flex-col justify-between space-y-4"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-white/[0.06]">
                <div>
                  <h3 className="text-sm font-bold text-white font-display">
                    {msg.name}
                  </h3>
                  <a
                    href={`mailto:${msg.email}`}
                    className="text-xs font-mono text-cyan-400 hover:underline inline-flex items-center gap-1"
                  >
                    <span>{msg.email}</span>
                    <ArrowUpRight className="w-3 h-3" />
                  </a>
                </div>

                <div className="text-[11px] font-mono text-zinc-500 flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5" />
                  <span>
                    {msg.created_at
                      ? new Date(msg.created_at).toLocaleDateString()
                      : 'Recent'}
                  </span>
                </div>
              </div>

              <p className="text-xs sm:text-sm text-zinc-300 font-sans leading-relaxed whitespace-pre-wrap">
                {msg.message}
              </p>

              <div className="flex items-center justify-between pt-2 border-t border-white/[0.04]">
                <a
                  href={`mailto:${msg.email}?subject=Re: Inquiry for Aryan Kushwaha`}
                  className="px-3.5 py-1.5 rounded-lg bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 text-xs font-mono font-medium"
                >
                  Reply via Email
                </a>

                <button
                  onClick={() => handleDelete(msg.id)}
                  className="p-1.5 rounded-lg text-zinc-500 hover:text-red-400 hover:bg-white/[0.05]"
                  title="Delete message"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
