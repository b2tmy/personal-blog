import Link from 'next/link';
import Typewriter from '@/components/Typewriter';

interface HeroProps {
  postCount: number;
  tagCount: number;
}

const LINES = [
  '吸血鬼の、どうでもいい毎日。',
  '技术探索与生活记录。',
  'ドーナツ、ください。',
];

export default function Hero({ postCount, tagCount }: HeroProps) {
  return (
    <section
      className="relative overflow-hidden border-b"
      style={{ borderColor: 'var(--c-border-soft)' }}
    >
      <div className="grid-lines pointer-events-none absolute inset-0" aria-hidden="true" />

      <div
        className="pointer-events-none absolute -right-16 -top-24 h-[13rem] w-[13rem] opacity-70 sm:-right-12 sm:-top-24 sm:h-[26rem] sm:w-[26rem] sm:opacity-100"
        aria-hidden="true"
      >
        <div className="moon-disc h-full w-full animate-slowPulse" />
      </div>

      <span
        className="vertical-jp pointer-events-none absolute right-4 top-6 hidden select-none font-display text-5xl font-bold sm:right-8 sm:block"
        style={{ color: 'var(--c-border)' }}
        aria-hidden="true"
      >
        シノブ
      </span>

      <div className="relative mx-auto max-w-content px-5 pb-14 pt-14 sm:pb-20 sm:pt-24">
        <p
          className="font-display text-[0.68rem] uppercase tracking-[0.4em] sm:text-xs"
          style={{ color: 'var(--c-gold)' }}
        >
          Monogatari · 忍野忍
        </p>

        <h1 className="hero-title gold-text mt-4">物語の記録</h1>

        <p
          className="mt-5 min-h-[1.9rem] font-display text-base sm:text-lg"
          style={{ color: 'var(--c-muted)' }}
        >
          <Typewriter lines={LINES} />
        </p>

        <div className="mt-9 flex flex-wrap items-center gap-3">
          <Link href="/tags" className="btn-gold">
            <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M7 7h.01M7 3h5.5L21 11.5 12.5 20 4 11.5V5a2 2 0 012-2z"
              />
            </svg>
            按标签翻
          </Link>
          <Link href="/about" className="btn-ghost">
            关于这个博客
          </Link>
          <span className="hidden items-center gap-3 sm:flex">
            <span className="chip">
              <span style={{ color: 'var(--c-gold)' }}>{postCount}</span> 篇文章
            </span>
            <span className="chip">
              <span style={{ color: 'var(--c-gold)' }}>{tagCount}</span> 个标签
            </span>
          </span>
        </div>
      </div>
    </section>
  );
}
