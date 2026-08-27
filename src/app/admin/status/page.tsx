'use client';

import { useState, useEffect } from 'react';
import { CurrentStatusItem } from '@/types';
import { getCurrentStatus } from '@/lib/data-service';
import { createClient } from '@/lib/supabase/client';
import { Activity, Plus, Edit2, Trash2, Save, CheckCircle2, X } from 'lucide-react';

export default function AdminStatusPage() {
  const [items, setItems] = useState<CurrentStatusItem[]>([]);
  const [notification, setNotification] = useState<string | null>(null);
  const [editingItem, setEditingItem] = useState<CurrentStatusItem | null>(null);
  const [isNew, setIsNew] = useState(false);

  // Form state
  const [cat, setCat] = useState<CurrentStatusItem['category']>('building');
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [tag, setTag] = useState('');
  const [isActive, setIsActive] = useState(true);

  useEffect(() => {
    loadStatus();
  }, []);

  const loadStatus = async () => {
    const data = await getCurrentStatus();
    setItems(data);
  };

  const openNew = () => {
    setIsNew(true);
    setCat('building');
    setTitle('');
    setDescription('');
    setTag('Active Engineering');
    setIsActive(true);
    setEditingItem({
      id: `curr-${Date.now()}`,
      category: 'building',
      title: '',
      description: '',
      order_index: items.length + 1,
      is_active: true,
    });
  };

  const openEdit = (item: CurrentStatusItem) => {
    setIsNew(false);
    setEditingItem(item);
    setCat(item.category);
    setTitle(item.title);
    setDescription(item.description);
    setTag(item.tag || '');
    setIsActive(item.is_active);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    const updated: CurrentStatusItem = {
      id: editingItem?.id || `curr-${Date.now()}`,
      category: cat,
      title: title.trim(),
      description: description.trim(),
      tag: tag.trim(),
      order_index: items.length + 1,
      is_active: isActive,
    };

    const supabase = createClient();
    if (supabase) {
      try {
        await supabase.from('current_status').upsert([updated]);
      } catch (err) {
        console.error('Status upsert error:', err);
      }
    }

    if (isNew) {
      setItems((prev) => [...prev, updated]);
    } else {
      setItems((prev) => prev.map((i) => (i.id === updated.id ? updated : i)));
    }

    setNotification(`Status for "${updated.title}" saved.`);
    setTimeout(() => setNotification(null), 3000);
    setEditingItem(null);
  };

  const handleDelete = async (id: string) => {
    const supabase = createClient();
    if (supabase) {
      try {
        await supabase.from('current_status').delete().eq('id', id);
      } catch (err) {
        console.error('Status delete error:', err);
      }
    }
    setItems((prev) => prev.filter((i) => i.id !== id));
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between pb-6 border-b border-white/[0.08]">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Activity className="w-4 h-4 text-cyan-400" />
            <span className="text-xs font-mono text-zinc-400 uppercase tracking-widest">
              Live State Hub
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-display font-bold text-white">
            Currently Building / Learning CMS
          </h1>
        </div>

        <button
          onClick={openNew}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-zinc-950 text-xs font-mono font-bold transition-all shadow-lg shadow-cyan-500/20"
        >
          <Plus className="w-4 h-4" />
          <span>Add Status Item</span>
        </button>
      </div>

      {notification && (
        <div className="p-3.5 rounded-xl bg-emerald-950/30 border border-emerald-500/30 text-xs font-mono text-emerald-300 flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
          <span>{notification}</span>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {items.map((item) => (
          <div
            key={item.id}
            className="p-5 rounded-2xl glass-panel border border-white/[0.08] flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-[11px] font-mono uppercase text-cyan-400 font-bold">
                  {item.category.toUpperCase()}
                </span>
                <span
                  className={`text-[10px] font-mono px-2 py-0.5 rounded ${
                    item.is_active
                      ? 'bg-emerald-500/10 text-emerald-300 border border-emerald-500/20'
                      : 'bg-zinc-800 text-zinc-500'
                  }`}
                >
                  {item.is_active ? 'Active' : 'Hidden'}
                </span>
              </div>

              <h4 className="text-sm font-display font-bold text-white mb-1.5">
                {item.title}
              </h4>
              <p className="text-xs text-zinc-400 mb-3">{item.description}</p>
              {item.tag && (
                <span className="text-[10px] font-mono text-zinc-500">#{item.tag}</span>
              )}
            </div>

            <div className="flex items-center justify-end gap-2 pt-3 border-t border-white/[0.06] mt-4">
              <button
                onClick={() => openEdit(item)}
                className="p-1.5 rounded-lg bg-white/[0.04] hover:bg-cyan-500/20 text-zinc-400 hover:text-cyan-300"
              >
                <Edit2 className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={() => handleDelete(item.id)}
                className="p-1.5 rounded-lg bg-white/[0.04] hover:bg-red-500/20 text-zinc-400 hover:text-red-400"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {editingItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-xl">
          <div className="w-full max-w-lg glass-panel p-6 rounded-2xl border border-white/[0.12] text-xs font-mono space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-white/[0.08]">
              <h3 className="text-base font-display font-bold text-white">
                {isNew ? 'Create Status Item' : 'Edit Status Item'}
              </h3>
              <button onClick={() => setEditingItem(null)}>
                <X className="w-4 h-4 text-zinc-400" />
              </button>
            </div>

            <form onSubmit={handleSave} className="space-y-3">
              <div>
                <label className="block text-zinc-400 mb-1">Category</label>
                <select
                  value={cat}
                  onChange={(e) => setCat(e.target.value as CurrentStatusItem['category'])}
                  className="w-full px-3 py-2 rounded-xl bg-[#11131B] border border-white/[0.1] text-white outline-none"
                >
                  <option value="building">Currently Building</option>
                  <option value="learning">Currently Learning</option>
                  <option value="exploring">Currently Exploring</option>
                  <option value="targeting">Targeting Roles</option>
                </select>
              </div>

              <div>
                <label className="block text-zinc-400 mb-1">Title</label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. Jarvis Multi-Agent Ecosystem"
                  className="w-full px-3 py-2 rounded-xl bg-black/40 border border-white/[0.1] text-white outline-none"
                />
              </div>

              <div>
                <label className="block text-zinc-400 mb-1">Description</label>
                <textarea
                  rows={3}
                  required
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Details of what you are working on or studying"
                  className="w-full px-3 py-2 rounded-xl bg-black/40 border border-white/[0.1] text-white outline-none resize-none font-sans"
                />
              </div>

              <div>
                <label className="block text-zinc-400 mb-1">Tag (Optional)</label>
                <input
                  type="text"
                  value={tag}
                  onChange={(e) => setTag(e.target.value)}
                  placeholder="Active Engineering, AI Deep Dive, etc."
                  className="w-full px-3 py-2 rounded-xl bg-black/40 border border-white/[0.1] text-white outline-none"
                />
              </div>

              <div className="flex items-center gap-2">
                <label className="flex items-center gap-1.5 cursor-pointer text-zinc-300">
                  <input
                    type="checkbox"
                    checked={isActive}
                    onChange={(e) => setIsActive(e.target.checked)}
                    className="rounded text-cyan-500"
                  />
                  <span>Display Active on Public Site</span>
                </label>
              </div>

              <div className="flex justify-end gap-2 pt-3 border-t border-white/[0.08]">
                <button
                  type="button"
                  onClick={() => setEditingItem(null)}
                  className="px-3 py-1.5 text-zinc-400"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-zinc-950 font-bold"
                >
                  Save Status
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
