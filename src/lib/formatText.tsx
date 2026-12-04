import React from 'react';

type FormatVariant = 'blog' | 'experience';

const COMPANY_HIGHLIGHTS = ['RealAI', 'PHICSIT', 'Sewakunj'];

export function renderFormattedText(
  text: string,
  variant: FormatVariant = 'blog'
): React.ReactNode {
  const parts: React.ReactNode[] = [];
  const regex = /\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)|\*\*([^*]+)\*\*|`([^`]+)`/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = regex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      parts.push(text.slice(lastIndex, match.index));
    }

    if (match[1] && match[2]) {
      parts.push(
        <a
          key={`${match.index}-${match[2]}`}
          href={match[2]}
          target="_blank"
          rel="noopener noreferrer"
          onClick={(e) => e.stopPropagation()}
          className={
            variant === 'experience'
              ? 'text-orange-500 hover:text-orange-400 font-bold underline underline-offset-2 transition-colors'
              : 'text-amber-400 hover:text-amber-300 underline underline-offset-2 transition-colors cursor-pointer'
          }
        >
          {match[1]}
        </a>
      );
    } else if (match[3]) {
      const boldText = match[3];
      const isCompany =
        variant === 'experience' &&
        COMPANY_HIGHLIGHTS.some((name) => boldText.includes(name));
      parts.push(
        <strong
          key={`${match.index}-b`}
          className={
            variant === 'experience'
              ? isCompany
                ? 'text-white font-extrabold'
                : 'text-orange-400 font-bold'
              : 'text-white font-semibold'
          }
        >
          {boldText}
        </strong>
      );
    } else if (match[4]) {
      parts.push(
        <code
          key={`${match.index}-c`}
          className="px-1.5 py-0.5 rounded bg-white/10 text-amber-300 font-mono text-[0.88em]"
        >
          {match[4]}
        </code>
      );
    }

    lastIndex = regex.lastIndex;
  }

  if (lastIndex < text.length) {
    parts.push(text.slice(lastIndex));
  }

  return parts.length > 0 ? parts : text;
}
