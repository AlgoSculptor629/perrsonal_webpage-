'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { createClient } from '@/lib/supabase/client';
import {
  LayoutDashboard,
  FolderGit2,
  GraduationCap,
  Sparkles,
  Activity,
  User,
  Mail,
  LogOut,
  ExternalLink,
  Terminal,
} from 'lucide-react';
import AdminLoginPage from './login/page';

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [mounted, setMounted] = useState(false);
  const [authenticated, setAuthenticated] = useState<boolean>(false);

  useEffect(() => {
    setMounted(true);
    
    // Verify authentication with server-side session check
    const verifyAuth = async () => {
      try {
        const response = await fetch('/api/auth/me');
        
        if (response.ok) {
          // User is authenticated
          setAuthenticated(true);
        } else {
          // Not authenticated (401 or other error)
          setAuthenticated(false);
          // Redirect to login if not on login page
          if (pathname !== '/admin/login') {
            router.push('/admin/login');
          }
        }
      } catch (err) {
        console.error('Auth verification failed:', err);
        setAuthenticated(false);
        if (pathname !== '/admin/login') {
          router.push('/admin/login');
        }
      }
    };

    verifyAuth();
  }, [pathname, router]);

  const handleLogout = async () => {
    try {
      const supabase = createClient();
      if (supabase) {
        await supabase.auth.signOut();
      }
    } catch (err) {
      console.error('Logout error:', err);
    } finally {
      setAuthenticated(false);
      router.push('/admin/login');
    }
  };

  if (!mounted) {
    return (
      <div className="min-h-screen bg-[#050608] flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-cyan-400/20 border-t-cyan-400 rounded-full animate-spin" />
      </div>
    );
  }

  // If user is on /admin/login or not yet authenticated, render the login form directly
  if (pathname === '/admin/login' || !authenticated) {
    return <AdminLoginPage />;
  }

  const navLinks = [
    { name: 'Overview', href: '/admin', icon: LayoutDashboard },
    { name: 'Projects CMS', href: '/admin/projects', icon: FolderGit2 },
    { name: 'Academics & SPI', href: '/admin/academics', icon: GraduationCap },
    { name: 'Skills & Certs', href: '/admin/skills', icon: Sparkles },
    { name: 'Current Status', href: '/admin/status', icon: Activity },
    { name: 'Profile & Settings', href: '/admin/profile', icon: User },
    { name: 'Recruiter Messages', href: '/admin/messages', icon: Mail },
  ];

  return (
    <div className="min-h-screen bg-[#050608] text-[#EDEDED] flex flex-col md:flex-row">
      {/* Admin Sidebar */}
      <aside className="w-full md:w-64 bg-[#090A0F] border-r border-white/[0.08] p-5 flex flex-col justify-between shrink-0">
        <div>
          {/* Brand */}
          <div className="flex items-center gap-2.5 mb-8 pb-4 border-b border-white/[0.06]">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-cyan-500 to-purple-600 flex items-center justify-center text-white shadow-lg shadow-cyan-500/20">
              <Terminal className="w-4 h-4" />
            </div>
            <div>
              <div className="font-display font-bold text-sm text-white">
                Portfolio CMS
              </div>
              <div className="text-[10px] font-mono text-cyan-400">
                Admin Control Room
              </div>
            </div>
          </div>

          {/* Nav items */}
          <nav className="space-y-1">
            {navLinks.map((item) => {
              const Icon = item.icon;
              const isActive = pathname === item.href;

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-xs font-mono transition-all ${
                    isActive
                      ? 'bg-cyan-500/15 text-cyan-300 border border-cyan-500/30 font-semibold'
                      : 'text-zinc-400 hover:text-white hover:bg-white/[0.04]'
                  }`}
                >
                  <Icon className={`w-4 h-4 ${isActive ? 'text-cyan-400' : 'text-zinc-400'}`} />
                  <span>{item.name}</span>
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Bottom Actions */}
        <div className="pt-6 border-t border-white/[0.06] space-y-2 mt-6 md:mt-0">
          <Link
            href="/"
            target="_blank"
            className="flex items-center justify-between px-3.5 py-2 rounded-xl text-xs font-mono text-zinc-400 hover:text-cyan-300 hover:bg-white/[0.04] transition-all"
          >
            <span>Live Portfolio</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </Link>

          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-mono text-red-400 hover:bg-red-500/10 transition-all text-left cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>End Session</span>
          </button>
        </div>
      </aside>

      {/* Admin Content Area */}
      <main className="flex-1 p-6 sm:p-10 overflow-y-auto max-h-screen custom-scrollbar">
        {children}
      </main>
    </div>
  );
}
