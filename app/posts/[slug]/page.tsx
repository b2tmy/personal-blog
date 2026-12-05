import { getAllPosts, getPostBySlug } from '@/lib/posts';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import type { Metadata } from 'next';
import MarkdownRenderer from '@/components/MarkdownRenderer';
import ReadingProgress from '@/components/ReadingProgress';
import TableOfContents from '@/components/TableOfContents';

interface Props {
  params: { slug: string };
}

export function generateStaticParams() {
  const posts = getAllPosts();
  return posts.map((post) => ({ slug: post.slug }));
}

// 每篇文章自己的 title / description，否则所有页面共用 layout 的站点标题
export function generateMetadata({ params }: Props): Metadata {
  const post = getPostBySlug(params.slug);
  if (!post) {
    return {};
  }

  return {
    title: post.title,
    description: post.excerpt || undefined,
    openGraph: {
      title: post.title,
      description: post.excerpt || undefined,
      type: 'article',
      publishedTime: post.date || undefined,
    },
  };
}

export default function PostPage({ params }: Props) {
  const post = getPostBySlug(params.slug);

  if (!post) {
    notFound();
  }

  const formattedDate = post.date
    ? new Date(post.date).toLocaleDateString('zh-CN', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      })
    : '';

  return (
    <div className="mx-auto max-w-content px-5 py-10 sm:py-14">
      <ReadingProgress />

      <Link
        href="/"
        className="group mb-8 inline-flex items-center gap-1.5 text-sm transition-colors"
        style={{ color: 'var(--c-faint)' }}
      >
        <svg
          className="h-4 w-4 transition-transform group-hover:-translate-x-0.5"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.8}
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
        </svg>
        返回首页
      </Link>

      <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_14rem]">
        <article className="min-w-0">
          <header className="mb-9">
            {post.tags.length > 0 && (
              <div className="mb-4 flex flex-wrap gap-2">
                {post.tags.map((tag) => (
                  <Link
                    key={tag}
                    href={`/tags/${encodeURIComponent(tag)}`}
                    className="chip chip-gold"
                  >
                    {tag}
                  </Link>
                ))}
              </div>
            )}

            <h1
              className="font-display text-3xl font-bold leading-tight tracking-tight sm:text-4xl"
              style={{ color: 'var(--c-text)' }}
            >
              {post.title}
            </h1>

            <div
              className="mt-5 flex flex-wrap items-center gap-5 pb-5 text-sm"
              style={{ color: 'var(--c-faint)', borderBottom: '1px solid var(--c-border-soft)' }}
            >
              <time dateTime={post.date} className="flex items-center gap-1.5">
                <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={1.6} viewBox="0 0 24 24">
                  <rect x="3" y="5" width="18" height="16" rx="2" />
                  <path strokeLinecap="round" d="M8 3v4m8-4v4M3 11h18" />
                </svg>
                {formattedDate}
              </time>
              <span className="flex items-center gap-1.5">
                <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={1.6} viewBox="0 0 24 24">
                  <circle cx="12" cy="12" r="9" />
                  <path strokeLinecap="round" d="M12 8v4l3 2" />
                </svg>
                预计阅读 {post.readingMinutes} 分钟
              </span>
              <span
                className="ml-auto hidden font-display text-xs tracking-[0.24em] sm:block"
                style={{ color: 'var(--c-border)' }}
                aria-hidden="true"
              >
                物語
              </span>
            </div>
          </header>

          <MarkdownRenderer content={post.content} />

          <div
            className="mt-14 flex flex-wrap items-center gap-3 pt-7"
            style={{ borderTop: '1px solid var(--c-border-soft)' }}
          >
            <Link href="/" className="btn-ghost">
              <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M7 16l-4-4m0 0l4-4m-4 4h18" />
              </svg>
              返回文章列表
            </Link>
            <span className="text-xs" style={{ color: 'var(--c-faint)' }}>
              ドーナツを一つ、ください。
            </span>
          </div>
        </article>

        <aside className="hidden lg:block">
          <div className="sticky top-24">
            <TableOfContents />
          </div>
        </aside>
      </div>
    </div>
  );
}
