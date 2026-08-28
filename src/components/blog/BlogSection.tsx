'use client';

import { motion } from 'framer-motion';
import { BlogPost } from '@/types';
import { BookOpen, ArrowRight, Clock, Tag, ExternalLink } from 'lucide-react';

interface BlogSectionProps {
  posts: BlogPost[];
}

const CATEGORY_COLORS: Record<string, string> = {
  'AI Architecture': 'text-cyan-300 bg-cyan-500/10 border-cyan-500/30',
  'System Design': 'text-purple-300 bg-purple-500/10 border-purple-500/30',
  'Career & Engineering': 'text-emerald-300 bg-emerald-500/10 border-emerald-500/30',
};

function BlogCard({ post, idx }: { post: BlogPost; idx: number }) {
  const colorClass = CATEGORY_COLORS[post.category] ?? 'text-zinc-300 bg-white/[0.04] border-white/[0.1]';

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: idx * 0.1 }}
      className="group p-6 rounded-2xl bg-[#080B12]/90 border border-white/[0.08] hover:border-cyan-500/30 transition-all duration-300 flex flex-col justify-between"
    >
      <div>
        {/* Category & Read Time */}
        <div className="flex items-center justify-between mb-4">
          <span className={`text-[11px] font-mono font-semibold px-2.5 py-0.5 rounded-full border ${colorClass}`}>
            {post.category}
          </span>
          <div className="flex items-center gap-1.5 text-[11px] font-mono text-zinc-500">
            <Clock className="w-3 h-3" />
            <span>{post.readTime}</span>
          </div>
        </div>

        {/* Title */}
        <h3 className="text-base sm:text-lg font-display font-bold text-white mb-1.5 group-hover:text-cyan-300 transition-colors leading-snug">
          {post.title}
        </h3>

        {/* Subtitle */}
        <p className="text-xs text-zinc-500 italic mb-3">{post.subtitle}</p>

        {/* Excerpt */}
        <p className="text-xs sm:text-[13px] text-zinc-400 leading-relaxed mb-5 line-clamp-3">
          {post.excerpt}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-1.5 mb-4">
          {post.tags.slice(0, 3).map((tag, i) => (
            <span key={i} className="flex items-center gap-1 text-[10px] font-mono text-zinc-500 bg-white/[0.03] border border-white/[0.06] px-2 py-0.5 rounded">
              <Tag className="w-2.5 h-2.5" />
              {tag}
            </span>
          ))}
        </div>
      </div>

      {/* Footer CTA */}
      <div className="flex items-center justify-between pt-4 border-t border-white/[0.06]">
        <span className="text-[11px] font-mono text-zinc-600">{post.publishedDate}</span>
        {post.externalUrl ? (
          <a
            href={post.externalUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 text-xs font-mono text-cyan-400 hover:text-cyan-300 transition-colors group-hover:translate-x-0.5 duration-200"
          >
            <span>Read on Medium</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        ) : (
          <div className="flex items-center gap-1.5 text-xs font-mono text-zinc-500">
            <span>Coming soon</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </div>
        )}
      </div>
    </motion.div>
  );
}

export function BlogSection({ posts }: BlogSectionProps) {
  return (
    <section id="insights" className="py-24 relative overflow-hidden">
      {/* Subtle ambient bottom glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full max-w-2xl h-48 bg-gradient-radial from-cyan-500/8 to-transparent blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <BookOpen className="w-4 h-4 text-cyan-400" />
              <span className="text-xs font-mono font-bold tracking-widest uppercase text-cyan-400">
                Thought Leadership
              </span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-display font-extrabold text-white mb-3">
              Engineering Insights
            </h2>
            <p className="text-sm sm:text-base text-zinc-400 max-w-xl leading-relaxed">
              Technical writeups on multi-agent systems, database tradeoffs, and AI engineering for production environments.
            </p>
          </div>

          {/* Passive credibility note */}
          <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/[0.08] text-xs font-mono text-zinc-400 max-w-xs self-start">
            <span className="text-cyan-400 font-semibold block mb-1">Thought Leadership Signal</span>
            Writing about production AI systems, architectural tradeoffs, and engineering interview preparation.
          </div>
        </div>

        {/* Blog Card Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {posts.map((post, idx) => (
            <BlogCard key={post.id} post={post} idx={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}
