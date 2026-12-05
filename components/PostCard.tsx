import Link from 'next/link';
import { PostMeta } from '@/lib/posts';

interface PostCardProps {
  post: PostMeta;
}

export default function PostCard({ post }: PostCardProps) {
  const formattedDate = post.date
    ? new Date(post.date).toLocaleDateString('zh-CN', {
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
      })
    : '';

  return (
    <article className="post-card group">
      <Link href={`/posts/${post.slug}`} className="block px-6 py-5 sm:px-7 sm:py-6">
        <div className="flex flex-wrap items-center gap-2">
          {post.tags.map((tag) => (
            <span key={tag} className="chip chip-gold">
              {tag}
            </span>
          ))}
          <span className="ml-auto font-display text-xs tracking-[0.18em]" style={{ color: 'var(--c-faint)' }}>
            {formattedDate}
          </span>
        </div>

        <h2
          className="mt-3 font-display text-xl font-bold leading-snug transition-colors group-hover:opacity-90 sm:text-[1.35rem]"
          style={{ color: 'var(--c-text)' }}
        >
          {post.title}
        </h2>

        <p
          className="mt-2.5 line-clamp-2 text-sm leading-relaxed"
          style={{ color: 'var(--c-muted)' }}
        >
          {post.excerpt}
        </p>

        <div className="mt-4 flex items-center gap-4 text-xs" style={{ color: 'var(--c-faint)' }}>
          <span className="flex items-center gap-1.5">
            <svg className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth={1.7} viewBox="0 0 24 24">
              <circle cx="12" cy="12" r="9" />
              <path strokeLinecap="round" d="M12 8v4l3 2" />
            </svg>
            {post.readingMinutes} 分钟
          </span>
          <span
            className="ml-auto flex items-center gap-1 transition-colors group-hover:opacity-100"
            style={{ color: 'var(--c-gold)' }}
          >
            読む
            <svg className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14m-6-6l6 6-6 6" />
            </svg>
          </span>
        </div>
      </Link>
    </article>
  );
}
