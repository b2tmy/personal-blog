'use client';

import { useEffect, useState } from 'react';

interface Props {
  lines: string[];
  className?: string;
  typeSpeed?: number;
  holdTime?: number;
}

/** 首屏副标题：逐字打出来，停一下，删掉，换下一句。 */
export default function Typewriter({ lines, className = '', typeSpeed = 85, holdTime = 2200 }: Props) {
  const [text, setText] = useState('');
  const key = lines.join('\u0001');

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const list = key.split('\u0001').filter(Boolean);

    if (reduced || list.length === 0) {
      setText(list[0] ?? '');
      return;
    }

    let lineIndex = 0;
    let charIndex = 0;
    let deleting = false;
    let timer = 0;

    const step = () => {
      const current = list[lineIndex] ?? '';

      if (!deleting) {
        charIndex += 1;
        setText(current.slice(0, charIndex));
        if (charIndex >= current.length) {
          deleting = true;
          timer = window.setTimeout(step, holdTime);
          return;
        }
        timer = window.setTimeout(step, typeSpeed);
        return;
      }

      charIndex -= 1;
      setText(current.slice(0, Math.max(0, charIndex)));
      if (charIndex <= 0) {
        deleting = false;
        lineIndex = (lineIndex + 1) % list.length;
        timer = window.setTimeout(step, 420);
        return;
      }
      timer = window.setTimeout(step, typeSpeed / 2.2);
    };

    timer = window.setTimeout(step, 300);
    return () => window.clearTimeout(timer);
  }, [key, typeSpeed, holdTime]);

  return (
    <span className={className}>
      {text}
      <span className="type-caret" aria-hidden="true" />
    </span>
  );
}
