import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="mx-auto max-w-content px-5 py-24 text-center">
      <div className="relative mx-auto mb-8 h-24 w-24">
        <div className="moon-disc h-full w-full animate-slowPulse" aria-hidden="true" />
      </div>
      <p className="font-display text-[0.68rem] uppercase tracking-[0.4em]" style={{ color: 'var(--c-gold)' }}>
        Not Found
      </p>
      <h1 className="hero-title gold-text mt-3 text-4xl sm:text-5xl">404</h1>
      <p className="mt-4 text-sm" style={{ color: 'var(--c-muted)' }}>
        这条巷子里没有你要找的页面 &mdash; 帰りましょう。
      </p>
      <div className="mt-8 flex justify-center">
        <Link href="/" className="btn-gold">
          <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M3 10.5L12 3l9 7.5M5 10v10h14V10" />
          </svg>
          返回首页
        </Link>
      </div>
    </div>
  );
}
