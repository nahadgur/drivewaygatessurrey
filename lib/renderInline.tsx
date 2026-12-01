// lib/renderInline.tsx
//
// Inline markdown-link parser: [text](url) rendered as a real anchor inside
// prose. Same syntax as the blog renderer in app/blog/[slug]/BlogArticleClient.tsx.
// Internal (root-relative) links use next/link; external links open in a new tab.
// Plain text with no [..](..) is returned unchanged, so existing copy renders
// exactly as before. Leave className undefined inside .prose-editorial so the
// global `.prose-editorial a` style applies.
import Link from 'next/link';
import type { ReactNode } from 'react';

export function renderInline(text: string, className?: string): ReactNode[] {
  const out: ReactNode[] = [];
  const re = /\[([^\]]+)\]\(([^)]+)\)/g;
  let last = 0;
  let m: RegExpExecArray | null;
  let k = 0;
  while ((m = re.exec(text)) !== null) {
    if (m.index > last) out.push(text.slice(last, m.index));
    const label = m[1];
    const href = m[2];
    if (href.startsWith('/')) {
      out.push(<Link key={`il-${k++}`} href={href} className={className}>{label}</Link>);
    } else {
      out.push(<a key={`il-${k++}`} href={href} target="_blank" rel="noopener noreferrer" className={className}>{label}</a>);
    }
    last = re.lastIndex;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}
