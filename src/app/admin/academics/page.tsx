'use client';

import { useState, useEffect } from 'react';
import { Semester } from '@/types';
import { getSemesters } from '@/lib/data-service';
import { createClient } from '@/lib/supabase/client';
import {
  GraduationCap,
  Plus,
  Edit2,
  Trash2,
  Save,
  X,
  CheckCircle2,
  TrendingUp,
} from 'lucide-react';

export default function AdminAcademicsPage() {
  const [semesters, setSemesters] = useState<Semester[]>([]);
  const [editingSem, setEditingSem] = useState<Semester | null>(null);
  const [isNew, setIsNew] = useState(false);
  const [notification, setNotification] = useState<string | null>(null);

  // Form
  const [semNumber, setSemNumber] = useState(5);
  const [spi, setSpi] = useState(9.85);
  const [academicYear, setAcademicYear] = useState('2024 - 2025');
  const [courses, setCourses] = useState('');
  const [highlights, setHighlights] = useState('');

  useEffect(() => {
    loadSemesters();
  }, []);

  const loadSemesters = async () => {
    const data = await getSemesters();
    setSemesters(data);
  };

  const openNewModal = () => {
    setIsNew(true);
    setSemNumber(semesters.length + 1);
    setSpi(9.5);
    setAcademicYear('2024 - 2025');
    setCourses('Machine Learning Fundamentals, Compiler Design, Distributed Systems');
    setHighlights('Expanded study into deep neural architectures and distributed backend services.');
    setEditingSem({
      id: `sem-${semesters.length + 1}`,
      sem_number: semesters.length + 1,
      spi: 9.5,
      academic_year: '2024 - 2025',
      courses: [],
      order_index: semesters.length + 1,
    });
  };

  const openEditModal = (sem: Semester) => {
    setIsNew(false);
    setEditingSem(sem);
    setSemNumber(sem.sem_number);
    setSpi(sem.spi);
    setAcademicYear(sem.academic_year);
    setCourses(sem.courses.join(', '));
    setHighlights(sem.highlights || '');
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    const coursesArr = courses
      .split(',')
      .map((c) => c.trim())
      .filter(Boolean);

    const updated: Semester = {
      id: editingSem?.id || `sem-${semNumber}`,
      sem_number: semNumber,
      spi: Number(spi),
      academic_year: academicYear.trim(),
      courses: coursesArr,
      highlights: highlights.trim(),
      order_index: semNumber,
    };

    const supabase = createClient();
    if (supabase) {
      try {
        await supabase.from('semesters').upsert([updated]);
      } catch (err) {
        console.error('Supabase upsert error:', err);
      }
    }

    if (isNew) {
      setSemesters((prev) => [...prev, updated].sort((a, b) => a.sem_number - b.sem_number));
    } else {
      setSemesters((prev) =>
        prev
          .map((s) => (s.id === updated.id ? updated : s))
          .sort((a, b) => a.sem_number - b.sem_number)
      );
    }

    setNotification(`Semester ${updated.sem_number} results saved.`);
    setTimeout(() => setNotification(null), 3000);
    setEditingSem(null);
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Delete this semester record?')) return;
    const supabase = createClient();
    if (supabase) {
      try {
        await supabase.from('semesters').delete().eq('id', id);
      } catch (err) {
        console.error('Delete error:', err);
      }
    }
    setSemesters((prev) => prev.filter((s) => s.id !== id));
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-white/[0.08]">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <GraduationCap className="w-4 h-4 text-purple-400" />
            <span className="text-xs font-mono text-zinc-400 uppercase tracking-widest">
              Academics Telemetry
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-display font-bold text-white">
            Semester SPI & Coursework CMS
          </h1>
        </div>

        <button
          onClick={openNewModal}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-purple-500 hover:bg-purple-400 text-zinc-950 text-xs font-mono font-bold transition-all shadow-lg shadow-purple-500/20 cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>Add Next Semester Result</span>
        </button>
      </div>

      {notification && (
        <div className="p-3.5 rounded-xl bg-emerald-950/30 border border-emerald-500/30 text-xs font-mono text-emerald-300 flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
          <span>{notification}</span>
        </div>
      )}

      {/* Semesters List */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {semesters.map((sem) => (
          <div
            key={sem.id}
            className="p-5 rounded-2xl glass-panel border border-white/[0.08] flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-mono text-zinc-400">
                  Semester {sem.sem_number} • {sem.academic_year}
                </span>
                <span className="text-xl font-display font-bold text-cyan-400">
                  {sem.spi.toFixed(2)} SPI
                </span>
              </div>

              {sem.highlights && (
                <p className="text-xs text-zinc-300 mb-3 font-sans leading-relaxed">
                  {sem.highlights}
                </p>
              )}

              <div className="flex flex-wrap gap-1.5 mb-4">
                {sem.courses.map((c, idx) => (
                  <span
                    key={idx}
                    className="text-[10px] font-mono text-zinc-400 bg-white/[0.03] border border-white/[0.06] px-2 py-0.5 rounded"
                  >
                    {c}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-end gap-2 pt-3 border-t border-white/[0.06]">
              <button
                onClick={() => openEditModal(sem)}
                className="p-1.5 rounded-lg bg-white/[0.04] hover:bg-cyan-500/20 text-zinc-400 hover:text-cyan-300 transition-colors"
                title="Edit Semester"
              >
                <Edit2 className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={() => handleDelete(sem.id)}
                className="p-1.5 rounded-lg bg-white/[0.04] hover:bg-red-500/20 text-zinc-400 hover:text-red-400 transition-colors"
                title="Delete"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Edit Modal */}
      {editingSem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-xl animate-fade-in">
          <div className="relative w-full max-w-xl glass-panel rounded-2xl border border-white/[0.12] p-6 sm:p-8 shadow-2xl">
            <div className="flex items-center justify-between pb-4 mb-6 border-b border-white/[0.08]">
              <h2 className="text-xl font-display font-bold text-white">
                {isNew ? 'Record New Semester' : `Edit Semester ${editingSem.sem_number}`}
              </h2>
              <button
                onClick={() => setEditingSem(null)}
                className="p-1.5 rounded-lg text-zinc-400 hover:text-white bg-white/[0.05]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSave} className="space-y-4 text-xs font-mono">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block uppercase text-zinc-400 mb-1">Semester Number</label>
                  <input
                    type="number"
                    required
                    min={1}
                    max={8}
                    value={semNumber}
                    onChange={(e) => setSemNumber(Number(e.target.value))}
                    className="w-full px-3 py-2 rounded-xl bg-black/40 border border-white/[0.1] text-white focus:border-cyan-400 outline-none"
                  />
                </div>

                <div>
                  <label className="block uppercase text-zinc-400 mb-1">Semester SPI (e.g. 9.85)</label>
                  <input
                    type="number"
                    step="0.01"
                    required
                    min={0}
                    max={10}
                    value={spi}
                    onChange={(e) => setSpi(Number(e.target.value))}
                    className="w-full px-3 py-2 rounded-xl bg-black/40 border border-white/[0.1] text-white focus:border-cyan-400 outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block uppercase text-zinc-400 mb-1">Academic Year</label>
                <input
                  type="text"
                  required
                  value={academicYear}
                  onChange={(e) => setAcademicYear(e.target.value)}
                  placeholder="2024 - 2025"
                  className="w-full px-3 py-2 rounded-xl bg-black/40 border border-white/[0.1] text-white focus:border-cyan-400 outline-none"
                />
              </div>

              <div>
                <label className="block uppercase text-zinc-400 mb-1">Courses (Comma separated)</label>
                <textarea
                  rows={3}
                  value={courses}
                  onChange={(e) => setCourses(e.target.value)}
                  placeholder="Operating Systems, Computer Networks, Python for Data Science"
                  className="w-full px-3 py-2 rounded-xl bg-black/40 border border-white/[0.1] text-white focus:border-cyan-400 outline-none resize-none"
                />
              </div>

              <div>
                <label className="block uppercase text-zinc-400 mb-1">Semester Highlights / Notes</label>
                <textarea
                  rows={2}
                  value={highlights}
                  onChange={(e) => setHighlights(e.target.value)}
                  placeholder="Academic milestone details"
                  className="w-full px-3 py-2 rounded-xl bg-black/40 border border-white/[0.1] text-white focus:border-cyan-400 outline-none resize-none font-sans"
                />
              </div>

              <div className="flex items-center justify-end gap-3 pt-4 border-t border-white/[0.08]">
                <button
                  type="button"
                  onClick={() => setEditingSem(null)}
                  className="px-4 py-2 rounded-xl text-zinc-400 hover:text-white"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-xl bg-purple-500 hover:bg-purple-400 text-zinc-950 font-bold flex items-center gap-2"
                >
                  <Save className="w-4 h-4" />
                  <span>Save Result</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
