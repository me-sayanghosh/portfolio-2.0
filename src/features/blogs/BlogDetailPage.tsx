'use client';

import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  Calendar,
  Clock,
  Share2,
  Check,
  Copy,
  ArrowRight,
} from 'lucide-react';
import SubscribeBox from './components/SubscribeBox';
import { headingId } from './slug';
import { blogsData } from './data/blogsData';
import { ContactAndSignature } from '../contact';
import Breadcrumb from '../../components/ui/Breadcrumb';
import { renderFormattedText } from '../../lib/formatText';
import { useCopyToClipboard } from '../../lib/useCopyToClipboard';

interface BlogDetailPageProps {
  blogId: string;
}

export default function BlogDetailPage({ blogId }: BlogDetailPageProps) {
  const { copiedKey, copy } = useCopyToClipboard<'link' | number>();

  const blog = blogsData.find((b) => b.id === blogId);

  if (!blog) {
    notFound();
  }
  const byDate = [...blogsData].sort((a, b) => Date.parse(a.date) - Date.parse(b.date));
  const position = byDate.findIndex((b) => b.id === blog.id);
  const older = byDate[position - 1];
  const newer = byDate[position + 1];
  const shared = (tags: string[]) => tags.filter((t) => blog.tags.includes(t)).length;
  const moreArticles = blogsData
    .filter((b) => b.id !== blog.id)
    .sort((a, b) => shared(b.tags) - shared(a.tags))
    .slice(0, 2);

  return (
    <div className="pt-3 sm:pt-24 pb-16 sm:pb-24 max-w-4xl mx-auto px-4 sm:px-6">
      <Breadcrumb
        items={[
          { label: 'Home', href: '/' },
          { label: 'Blogs', href: '/blogs' },
          { label: blog.title },
        ]}
        className="mb-2.5 sm:mb-4"
        accentCurrent
      />

      <header className="mb-6 sm:mb-8 space-y-3 sm:space-y-4">
        <h1 className="font-bricolage text-2xl sm:text-4xl md:text-5xl font-bold text-white tracking-tight leading-tight">
          {blog.title}
        </h1>

        <div className="p-4 rounded-xl border border-white/10 bg-[#181818]">
          <p className="text-xs font-semibold text-amber-500 mb-1">TL;DR</p>
          <p className="text-xs sm:text-base text-gray-300 leading-relaxed">{blog.excerpt}</p>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-3.5 border-t border-b border-white/10 py-3">
          <div className="flex items-center gap-2.5 sm:gap-3">
            <img
              src={blog.author.avatar}
              alt={blog.author.name}
              className="w-8 h-8 sm:w-10 sm:h-10 rounded-full object-cover border border-white/20 shadow-sm"
            />
            <div>
              <p className="text-xs sm:text-sm font-bold text-white leading-tight">
                {blog.author.name}
              </p>
              <p className="text-[11px] sm:text-xs text-gray-400 font-sans mt-0.5">
                {blog.author.role}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5 sm:gap-4 text-[11px] sm:text-xs text-gray-400 font-sans">
            <span className="flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5 text-gray-500" />
              {blog.date}
            </span>
            <span>•</span>
            <span className="flex items-center gap-1">
              <Clock className="w-3.5 h-3.5 text-gray-500" />
              {blog.readTime}
            </span>
          </div>
        </div>
      </header>

      {blog.coverImage && (
        <div className="mb-8 sm:mb-10 space-y-3">
          <div className="relative w-full aspect-[16/9] sm:aspect-[21/9] rounded-xl sm:rounded-2xl overflow-hidden bg-[#111111] border border-white/10 shadow-2xl">
            <img
              src={blog.coverImage}
              alt={blog.title}
              className="w-full h-full object-cover"
            />
          </div>

          <div className="flex items-center justify-end">
            <button
              type="button"
              onClick={() => typeof window !== 'undefined' && copy(window.location.href, 'link')}
              className="inline-flex items-center gap-1.5 sm:gap-2 px-3.5 sm:px-4 py-1.5 rounded-full bg-[#1b1b1b] border border-white/10 hover:border-amber-500/30 active:scale-95 text-gray-300 hover:text-white text-xs sm:text-sm font-medium transition-all cursor-pointer shadow-sm"
            >
              {copiedKey === 'link' ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-400" />
                  <span className="text-emerald-400">Copied!</span>
                </>
              ) : (
                <>
                  <Share2 className="w-3.5 h-3.5 text-gray-400" />
                  <span>Share</span>
                </>
              )}
            </button>
          </div>
        </div>
      )}

      <nav aria-label="In this article" className="mb-8 text-sm">
        <p className="text-xs font-semibold text-gray-400 mb-2">In this article</p>
        <ol className="space-y-1 list-decimal pl-5 text-gray-300">
          {blog.sections.flatMap((s) => (s.heading ? [s.heading] : [])).map((heading) => (
            <li key={heading}>
              <a href={`#${headingId(heading)}`} className="hover:underline underline-offset-4">{heading}</a>
            </li>
          ))}
        </ol>
      </nav>

      <article className="space-y-6 sm:space-y-8 font-sans text-gray-300 leading-relaxed text-sm sm:text-base">
        {blog.sections.map((section, idx) => (
          <div key={idx} className="space-y-2.5 sm:space-y-3.5">
            {section.heading && (
              <h2 id={headingId(section.heading)} className="scroll-mt-24 text-lg sm:text-2xl font-bold text-white tracking-tight pt-2 sm:pt-3">
                {section.heading}
              </h2>
            )}

            {section.body && (
              <p className="text-gray-300 leading-relaxed text-xs sm:text-base whitespace-pre-line">
                {renderFormattedText(section.body)}
              </p>
            )}

            {section.bullets && section.bullets.length > 0 && (
              <ul className="space-y-1.5 sm:space-y-2 pl-4 sm:pl-5 list-disc text-gray-300 marker:text-amber-500 text-xs sm:text-base">
                {section.bullets.map((bullet, bIdx) => (
                  <li key={bIdx} className="leading-relaxed">
                    {renderFormattedText(bullet)}
                  </li>
                ))}
              </ul>
            )}

            {section.callout && (
              <div className="p-3.5 sm:p-5 rounded-xl bg-amber-500/5 border-l-4 border-amber-500 my-3 sm:my-4 text-amber-200/90 text-xs sm:text-sm italic shadow-inner leading-relaxed">
                {renderFormattedText(section.callout)}
              </div>
            )}

            {section.codeSnippet && (
              <div className="my-4 sm:my-5 rounded-xl overflow-hidden border border-white/10 bg-[#121212] shadow-2xl">
                <div className="flex items-center justify-between px-3.5 py-2 sm:px-4 sm:py-2.5 bg-[#1a1a1a] border-b border-white/10 text-[11px] sm:text-xs text-gray-400 font-mono">
                  <span className="truncate max-w-[200px] sm:max-w-none">
                    {section.codeSnippet.caption || section.codeSnippet.language}
                  </span>
                  <button
                    type="button"
                    onClick={() => copy(section.codeSnippet!.code, idx)}
                    className="flex items-center gap-1.5 text-gray-400 hover:text-white active:scale-95 transition-all cursor-pointer shrink-0"
                  >
                    {copiedKey === idx ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-400" />
                        <span className="text-emerald-400 font-sans">Copied!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span className="font-sans">Copy</span>
                      </>
                    )}
                  </button>
                </div>

                <pre className="p-3 sm:p-4 overflow-x-auto text-[11px] sm:text-sm font-mono text-gray-200 leading-relaxed scrollbar-thin">
                  <code>{section.codeSnippet.code}</code>
                </pre>
              </div>
            )}
          </div>
        ))}
      </article>

      <div className="border-t border-white/10 my-8 sm:my-12" />

      {moreArticles.length > 0 && (
        <div className="mb-14 sm:mb-16">
          <div className="flex items-center justify-between mb-4 sm:mb-6">
            <h2 className="font-bricolage text-lg sm:text-2xl font-bold text-white tracking-tight">
              More Articles
            </h2>
            <Link
              href="/blogs"
              className="text-xs sm:text-sm text-amber-500 hover:text-amber-400 font-semibold flex items-center gap-1 transition-colors cursor-pointer"
            >
              <span>View All</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4">
            {moreArticles.map((article) => (
              <Link
                key={article.id}
                href={`/blogs/${article.id}`}
                className="group cursor-pointer p-3.5 sm:p-5 rounded-xl bg-[#161616] hover:bg-[#202020] border border-white/10 hover:border-amber-500/30 active:scale-[0.99] active:bg-[#222222] transition-all duration-300 shadow-md flex flex-col justify-between"
              >
                <div>
                  {article.coverImage && (
                    <div className="relative w-full aspect-[16/9] rounded-lg overflow-hidden mb-3 bg-[#111111] border border-white/10">
                      <img
                        src={article.coverImage}
                        alt={article.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                  )}
                  <div className="flex items-center justify-end text-[10px] sm:text-[11px] text-gray-400 mb-1.5">
                    <span>{article.readTime}</span>
                  </div>
                  <h3 className="text-xs sm:text-base font-bold text-white group-hover:text-amber-400 transition-colors line-clamp-2 mb-1.5 leading-snug">
                    {article.title}
                  </h3>
                  <p className="text-[11px] sm:text-xs text-gray-400 line-clamp-2 font-sans">
                    {article.excerpt}
                  </p>
                </div>
                <div className="mt-3 pt-2.5 border-t border-white/5 flex items-center justify-between text-[11px] text-gray-500">
                  <span>{article.date}</span>
                  <ArrowRight className="w-3.5 h-3.5 text-amber-500 group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}

      <nav aria-label="Older and newer posts" className="mt-8 flex justify-between gap-4 text-sm text-gray-300">
        {older ? <Link href={`/blogs/${older.id}`} className="hover:underline">← {older.title}</Link> : <span />}
        {newer && <Link href={`/blogs/${newer.id}`} className="text-right hover:underline">{newer.title} →</Link>}
      </nav>

      <SubscribeBox />

      <ContactAndSignature />
    </div>
  );
}
