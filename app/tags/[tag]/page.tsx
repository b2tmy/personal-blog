import { getAllTags, getPostsByTag } from '@/lib/posts';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import PostCard from '@/components/PostCard';

interface Props {
  params: { tag: string };
}

export function generateStaticParams() {
  const tags = getAllTags();
  return tags.map(({ tag }) => ({ tag }));
}

export default function TagPage({ params }: Props) {
  const tag = decodeURIComponent(params.tag);
  const posts = getPostsByTag(tag);

  if (posts.length === 0) {
    notFound();
  }

  return (
    <div className="mx-auto max-w-content px-5 py-14">
      <Link
        href="/tags"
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
        所有标签
      </Link>

      <section className="mb-10">
        <p
          className="font-display text-[0.68rem] uppercase tracking-[0.4em]"
          style={{ color: 'var(--c-gold)' }}
        >
          Tag
        </p>
        <h1
          className="mt-3 font-display text-3xl font-bold tracking-tight sm:text-4xl"
          style={{ color: 'var(--c-text)' }}
        >
          <span style={{ color: 'var(--c-gold)' }}>#</span>
          {tag}
        </h1>
        <p className="mt-3 text-sm" style={{ color: 'var(--c-muted)' }}>
          共 {posts.length} 篇相关的文章
        </p>
      </section>

      <div className="grid gap-5">
        {posts.map((post, index) => (
          <div key={post.slug} data-reveal style={{ transitionDelay: `${Math.min(index, 5) * 70}ms` }}>
            <PostCard post={post} />
          </div>
        ))}
      </div>
    </div>
  );
}
