import { getAllTags } from '@/lib/posts';
import Link from 'next/link';

export default function TagsPage() {
  const tags = getAllTags();

  return (
    <div className="mx-auto max-w-content px-5 py-14">
      <section className="mb-10">
        <p
          className="font-display text-[0.68rem] uppercase tracking-[0.4em]"
          style={{ color: 'var(--c-gold)' }}
        >
          Index · 索引
        </p>
        <h1
          className="hero-title gold-text mt-3 text-3xl sm:text-4xl"
          style={{ fontSize: undefined }}
        >
          标签分类
        </h1>
        <p className="mt-3 text-sm" style={{ color: 'var(--c-muted)' }}>
          按标签浏览文章，找到感兴趣的内容。
        </p>
      </section>

      {tags.length === 0 ? (
        <div className="py-20 text-center">
          <div className="moon-disc mx-auto h-14 w-14 animate-floaty" aria-hidden="true" />
          <p className="mt-6 text-sm" style={{ color: 'var(--c-muted)' }}>
            暂无标签
          </p>
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {tags.map(({ tag, count }, index) => (
            <div key={tag} data-reveal style={{ transitionDelay: `${Math.min(index, 8) * 45}ms` }}>
              <Link href={`/tags/${encodeURIComponent(tag)}`} className="post-card group flex items-center gap-4 px-5 py-5">
                <span
                  className="grid h-9 w-9 shrink-0 place-items-center rounded-lg font-display text-xs font-bold"
                  style={{
                    color: 'var(--c-gold)',
                    background: 'color-mix(in srgb, var(--c-gold) 10%, transparent)',
                    border: '1px solid var(--c-gold-line)',
                  }}
                >
                  {String(index + 1).padStart(2, '0')}
                </span>
                <span className="min-w-0">
                  <span
                    className="block truncate font-display text-base font-semibold"
                    style={{ color: 'var(--c-text)' }}
                  >
                    {tag}
                  </span>
                  <span className="mt-0.5 block text-xs" style={{ color: 'var(--c-faint)' }}>
                    {count} 篇文章
                  </span>
                </span>
                <svg
                  className="ml-auto h-4 w-4 shrink-0 transition-transform group-hover:translate-x-0.5"
                  style={{ color: 'var(--c-gold)' }}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2}
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14m-6-6l6 6-6 6" />
                </svg>
              </Link>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
