'use client';

import { useEffect, useState } from 'react';

interface Item {
  id: string;
  text: string;
  depth: 2 | 3;
}

/** 文章目录：直接扫正文 h2/h3 的真实 id，滚动时高亮当前小节。 */
export default function TableOfContents() {
  const [items, setItems] = useState<Item[]>([]);
  const [active, setActive] = useState('');

  useEffect(() => {
    const headings = Array.from(
      document.querySelectorAll<HTMLElement>('.markdown-body h2[id], .markdown-body h3[id]'),
    );

    const list: Item[] = headings.map((heading) => ({
      id: heading.id,
      text: (heading.textContent ?? '').replace(/^◆\s*/, '').trim(),
      depth: heading.tagName === 'H2' ? 2 : 3,
    }));
    setItems(list);

    if (list.length === 0 || !('IntersectionObserver' in window)) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: '-84px 0px -68% 0px', threshold: [0, 1] },
    );

    headings.forEach((heading) => observer.observe(heading));
    return () => observer.disconnect();
  }, []);

  if (items.length < 2) return null;

  return (
    <nav aria-label="文章目录">
      <p
        className="font-display text-[0.68rem] uppercase tracking-[0.32em]"
        style={{ color: 'var(--c-gold)' }}
      >
        Index · 目录
      </p>
      <div className="mt-3">
        {items.map((item) => (
          <a
            key={item.id}
            href={`#${item.id}`}
            data-depth={item.depth}
            className={`toc-link${active === item.id ? ' is-active' : ''}`}
          >
            {item.text}
          </a>
        ))}
      </div>
    </nav>
  );
}
