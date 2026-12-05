import { getAllPosts, getAllTags } from '@/lib/posts';
import PostCard from '@/components/PostCard';
import Hero from '@/components/Hero';

export default function HomePage() {
  const posts = getAllPosts();
  const tags = getAllTags();

  return (
    <>
      <Hero postCount={posts.length} tagCount={tags.length} />

      <div className="mx-auto max-w-content px-5 py-14">
        <div className="mb-8 flex items-end justify-between">
          <h2
            className="font-display text-lg font-bold tracking-[0.14em] sm:text-xl"
            style={{ color: 'var(--c-text)' }}
          >
            最新の記事
            <span className="ml-3 text-xs font-normal tracking-[0.2em]" style={{ color: 'var(--c-faint)' }}>
              LATEST
            </span>
          </h2>
          <span className="text-xs" style={{ color: 'var(--c-faint)' }}>
            {posts.length} 篇
          </span>
        </div>

        {posts.length === 0 ? (
          <div className="py-20 text-center">
            <div className="moon-disc mx-auto h-16 w-16 animate-floaty" aria-hidden="true" />
            <p className="mt-6 text-sm" style={{ color: 'var(--c-muted)' }}>
              还没有文章，去 content/posts/ 里写第一篇吧。
            </p>
          </div>
        ) : (
          <div className="grid gap-5">
            {posts.map((post, index) => (
              <div key={post.slug} data-reveal style={{ transitionDelay: `${Math.min(index, 5) * 70}ms` }}>
                <PostCard post={post} />
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );
}
