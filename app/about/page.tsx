const SKILLS = [
  'JavaScript',
  'TypeScript',
  'React',
  'Next.js',
  'Vue.js',
  'Node.js',
  'Tailwind CSS',
  'Git',
  'Docker',
  'Python',
];

interface SectionProps {
  kana: string;
  title: string;
  children: React.ReactNode;
}

function Section({ kana, title, children }: SectionProps) {
  return (
    <section className="post-card px-6 py-6 sm:px-8 sm:py-7" data-reveal>
      <div className="mb-4 flex items-baseline gap-3">
        <h2 className="font-display text-lg font-bold" style={{ color: 'var(--c-text)' }}>
          {title}
        </h2>
        <span className="font-display text-[0.62rem] tracking-[0.3em]" style={{ color: 'var(--c-faint)' }}>
          {kana}
        </span>
      </div>
      {children}
    </section>
  );
}

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-5 py-14">
      <section className="mb-12 text-center">
        <div className="relative mx-auto mb-6 h-28 w-28">
          <div className="moon-disc h-full w-full animate-floaty" aria-hidden="true" />
          <span
            className="absolute inset-0 grid place-items-center font-display text-3xl font-bold"
            style={{ color: 'var(--c-on-gold)' }}
            aria-hidden="true"
          >
            忍
          </span>
        </div>
        <h1 className="hero-title gold-text text-3xl sm:text-4xl">关于我</h1>
        <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed" style={{ color: 'var(--c-muted)' }}>
          一名热爱技术的前端开发者，喜欢探索新事物，用代码创造价值。
        </p>
      </section>

      <div className="space-y-5">
        <Section kana="ABOUT THIS BLOG" title="关于博客">
          <p className="text-sm leading-7" style={{ color: 'var(--c-muted)' }}>
            这个博客是我记录学习过程和个人思考的空间。内容涵盖前端开发、编程技术、工具使用以及一些生活感悟。
            我希望通过写作来加深理解，同时也希望能帮助到正在学习相同技术的朋友。
          </p>
        </Section>

        <Section kana="STACK" title="技术栈">
          <div className="flex flex-wrap gap-2">
            {SKILLS.map((skill) => (
              <span key={skill} className="chip">
                {skill}
              </span>
            ))}
          </div>
        </Section>

        <Section kana="CONTACT" title="联系方式">
          <div className="space-y-3 text-sm" style={{ color: 'var(--c-muted)' }}>
            <p className="flex items-center gap-3">
              <span className="w-14 text-xs" style={{ color: 'var(--c-faint)' }}>
                GitHub
              </span>
              <a
                href="https://github.com/b2tmy"
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors"
                style={{ color: 'var(--c-gold)' }}
              >
                github.com/b2tmy
              </a>
            </p>
            <p className="flex items-center gap-3">
              <span className="w-14 text-xs" style={{ color: 'var(--c-faint)' }}>
                邮箱
              </span>
              <a href="mailto:hello@example.com" className="transition-colors" style={{ color: 'var(--c-gold)' }}>
                hello@example.com
              </a>
            </p>
          </div>
        </Section>
      </div>
    </div>
  );
}
