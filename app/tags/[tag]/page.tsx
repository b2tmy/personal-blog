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
    <div className="max-w-4xl mx-auto px-5 py-12">
      {/* Back Link */}
      <Link
        href="/tags"
        className="inline-flex items-center gap-1.5 text-sm text-gray-400 hover:text-indigo-600 transition-colors mb-8 group"
      >
        <svg
          className="w-4 h-4 group-hover:-translate-x-0.5 transition-transform"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
        所有标签
      </Link>

      {/* Header */}
      <section className="mb-10">
        <div className="flex items-center gap-3 mb-3">
          <span className="px-3 py-1 bg-indigo-100 text-indigo-600 text-sm font-medium rounded-full">
            {tag}
          </span>
          <span className="text-gray-400 text-sm">{posts.length} 篇文章</span>
        </div>
        <h1 className="text-3xl font-extrabold text-gray-900">
          标签：{tag}
        </h1>
      </section>

      {/* Posts */}
      <div className="grid gap-6">
        {posts.map((post) => (
          <PostCard key={post.slug} post={post} />
        ))}
      </div>
    </div>
  );
}
