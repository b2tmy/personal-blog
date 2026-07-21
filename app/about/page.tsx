export default function AboutPage() {
  return (
    <div className="max-w-3xl mx-auto px-5 py-12">
      {/* Hero */}
      <section className="mb-14 text-center">
        <div className="w-24 h-24 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-full flex items-center justify-center text-white text-3xl font-bold mx-auto mb-6 shadow-lg shadow-indigo-200">
          B
        </div>
        <h1 className="text-3xl font-extrabold text-gray-900 mb-3">关于我</h1>
        <p className="text-gray-500 text-lg max-w-xl mx-auto leading-relaxed">
          一名热爱技术的前端开发者，喜欢探索新事物，用代码创造价值。
        </p>
      </section>

      {/* Content */}
      <div className="space-y-8">
        {/* 关于博客 */}
        <section className="bg-white rounded-2xl border border-gray-100 p-8">
          <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
            <svg className="w-5 h-5 text-indigo-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" />
            </svg>
            关于博客
          </h2>
          <p className="text-gray-600 leading-relaxed">
            这个博客是我记录学习过程和个人思考的空间。内容涵盖前端开发、编程技术、工具使用以及一些生活感悟。我希望通过写作来加深理解，同时也希望能帮助到正在学习相同技术的朋友。
          </p>
        </section>

        {/* 技能 */}
        <section className="bg-white rounded-2xl border border-gray-100 p-8">
          <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
            <svg className="w-5 h-5 text-indigo-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
            </svg>
            技术栈
          </h2>
          <div className="flex flex-wrap gap-2">
            {[
              'JavaScript', 'TypeScript', 'React', 'Next.js', 'Vue.js',
              'Node.js', 'Tailwind CSS', 'Git', 'Docker', 'Python',
            ].map((skill) => (
              <span
                key={skill}
                className="px-3 py-1.5 bg-gray-50 text-gray-700 text-sm font-medium rounded-lg border border-gray-100 hover:border-indigo-200 hover:text-indigo-600 transition-colors cursor-default"
              >
                {skill}
              </span>
            ))}
          </div>
        </section>

        {/* 联系方式 */}
        <section className="bg-white rounded-2xl border border-gray-100 p-8">
          <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
            <svg className="w-5 h-5 text-indigo-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
            联系方式
          </h2>
          <div className="space-y-3 text-gray-600">
            <p className="flex items-center gap-3">
              <span className="text-gray-400 w-16 text-sm">GitHub</span>
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-indigo-600 hover:text-indigo-800 transition-colors"
              >
                github.com/yourname
              </a>
            </p>
            <p className="flex items-center gap-3">
              <span className="text-gray-400 w-16 text-sm">邮箱</span>
              <a
                href="mailto:hello@example.com"
                className="text-indigo-600 hover:text-indigo-800 transition-colors"
              >
                hello@example.com
              </a>
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}
