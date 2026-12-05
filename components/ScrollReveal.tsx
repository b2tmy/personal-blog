'use client';

import { usePathname } from 'next/navigation';
import { useEffect } from 'react';

/**
 * 给带 data-reveal 的元素加滚动渐入。
 * 渐进增强：元素默认可见，只有确认在视口下方才先藏起来再淡入。
 */
export default function ScrollReveal() {
  const pathname = usePathname();

  useEffect(() => {
    const elements = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'));
    if (elements.length === 0) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || !('IntersectionObserver' in window)) {
      elements.forEach((el) => el.classList.remove('reveal-armed'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target as HTMLElement;
          el.classList.remove('reveal-armed');
          el.classList.add('reveal-in');
          observer.unobserve(el);
        });
      },
      { rootMargin: '0px 0px -6% 0px', threshold: 0.05 },
    );

    elements.forEach((el) => {
      if (el.classList.contains('reveal-in')) return;
      const rect = el.getBoundingClientRect();
      // 只在元素整体还在视口下面时才藏，视口内的直接显示
      if (rect.top > window.innerHeight * 0.96) {
        el.classList.add('reveal-armed');
      } else {
        el.classList.add('reveal-in');
      }
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, [pathname]);

  return null;
}
