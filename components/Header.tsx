'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import ThemeToggle from '@/components/ThemeToggle';

const navItems = [
  { href: '/', label: '首页' },
  { href: '/tags', label: '标签' },
  { href: '/about', label: '关于' },
];

export default function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const isActive = (href: string) =>
    href === '/' ? pathname === '/' : pathname.startsWith(href);

  return (
    <header className="site-header">
      <div className="mx-auto flex h-16 max-w-content items-center justify-between px-5">
        <Link href="/" className="group flex items-center gap-2.5">
          <span className="brand-mark">忍</span>
          <span className="flex flex-col leading-none">
            <span
              className="font-display text-[0.98rem] font-bold tracking-[0.14em] transition-colors group-hover:opacity-90"
              style={{ color: 'var(--c-text)' }}
            >
              物語の記録
            </span>
            <span
              className="mt-1 text-[0.6rem] tracking-[0.28em]"
              style={{ color: 'var(--c-faint)' }}
            >
              SHINOBU&nbsp;LOG
            </span>
          </span>
        </Link>

        <div className="flex items-center gap-1.5">
          <nav className="hidden items-center gap-1 sm:flex">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="nav-link"
                data-active={isActive(item.href)}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <ThemeToggle />

          <button
            type="button"
            className="icon-button sm:hidden"
            onClick={() => setMobileOpen((open) => !open)}
            aria-label="切换菜单"
            aria-expanded={mobileOpen}
          >
            <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24">
              {mobileOpen ? (
                <path strokeLinecap="round" d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" d="M4 7h16M4 12h16M4 17h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div
          className="sm:hidden"
          style={{ borderTop: '1px solid var(--c-border-soft)', background: 'var(--c-bg)' }}
        >
          <nav className="mx-auto flex max-w-content flex-col px-4 py-2">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="nav-link"
                data-active={isActive(item.href)}
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
