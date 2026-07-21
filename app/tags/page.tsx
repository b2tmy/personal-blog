import { getAllTags } from '@/lib/posts';
import Link from 'next/link';

export default function TagsPage() {
  const tags = getAllTags();

  return (
    <div className="max-w-4xl mx-auto px-5 py-12">
      {/* Header */}
      <section className="mb-12">
        <h1 className="text-3xl font-extrabold text-gray-900 mb-3 tracking-tight">
          标签分类
        </h1>
        <p className="text-gray-500 text-lg">
          按标签浏览文章，找到你感兴趣的内容
        </p>
      </section>

      {tags.length === 0 ? (
        <div className="text-center py-20">
          <div className="text-6xl mb-4">🏷️</div>
          <p className="text-gray-400 text-lg">暂无标签</p>
        </div>
      ) : (
        <div className="flex flex-wrap gap-3">
          {tags.map(({ tag, count }) => (
            <Link
              key={tag}
              href={`/tags/${encodeURIComponent(tag)}`}
              className="group flex items-center gap-3 px-5 py-3 bg-white border border-gray-100 rounded-xl hover:border-indigo-200 hover:shadow-md hover:shadow-indigo-50 transition-all duration-200"
            >
              <span className="text-gray-800 font-medium group-hover:text-indigo-600 transition-colors">
                {tag}
              </span>
              <span className="px-2 py-0.5 bg-gray-100 text-gray-500 text-xs font-medium rounded-full group-hover:bg-indigo-50 group-hover:text-indigo-600 transition-colors">
                {count} 篇
              </span>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
