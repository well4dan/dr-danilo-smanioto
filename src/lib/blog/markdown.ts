import { marked } from 'marked';
import sanitizeHtml from 'sanitize-html';

export interface TocItem {
  id: string;
  text: string;
  level: 2 | 3;
}

export interface RenderedMarkdown {
  html: string;
  toc: TocItem[];
  readingTimeMin: number;
}

function toHeadingId(text: string): string {
  return text
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 64) || 'secao';
}

export function estimateReadingTime(markdown: string): number {
  const words = markdown
    .replace(/[#>*_`[\]()-]/g, ' ')
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;
  return Math.max(1, Math.min(60, Math.ceil(words / 190)));
}

export function sanitizeMarkdownHtml(rawHtml: string): string {
  return sanitizeHtml(rawHtml, {
    allowedTags: [
      'h2',
      'h3',
      'h4',
      'p',
      'ul',
      'ol',
      'li',
      'strong',
      'em',
      'blockquote',
      'a',
      'code',
      'hr',
      'br',
    ],
    allowedAttributes: {
      h2: ['id'],
      h3: ['id'],
      h4: ['id'],
      a: ['href', 'rel', 'target'],
    },
    allowedSchemes: ['http', 'https', 'mailto'],
    allowProtocolRelative: false,
    disallowedTagsMode: 'discard',
    transformTags: {
      a: (_tagName, attribs) => {
        const href = attribs.href ?? '';
        const isExternal = /^https?:\/\//i.test(href);
        if (isExternal) {
          return {
            tagName: 'a',
            attribs: {
              href,
              target: '_blank',
              rel: 'noopener noreferrer',
            } as Record<string, string>,
          };
        }
        return {
          tagName: 'a',
          attribs: { href } as Record<string, string>,
        };
      },
    },
  });
}

export function renderSafeMarkdown(markdown: string): RenderedMarkdown {
  const rawHtml = marked.parse(markdown, {
    async: false,
    gfm: true,
    breaks: false,
  }) as string;

  const clean = sanitizeMarkdownHtml(rawHtml);

  const toc: TocItem[] = [];
  const usedIds = new Map<string, number>();

  const htmlWithIds = clean.replace(/<(h[23])>([\s\S]*?)<\/\1>/gi, (_match, tag: string, inner: string) => {
    const level = tag.toLowerCase() === 'h2' ? 2 : 3;
    const plainText = inner.replace(/<[^>]+>/g, '').trim();
    const baseId = toHeadingId(plainText);
    const seen = usedIds.get(baseId) ?? 0;
    usedIds.set(baseId, seen + 1);
    const id = seen === 0 ? baseId : `${baseId}-${seen + 1}`;
    if (plainText) {
      toc.push({ id, text: plainText, level });
    }
    return `<${tag} id="${id}">${inner}</${tag}>`;
  });

  return {
    html: htmlWithIds,
    toc,
    readingTimeMin: estimateReadingTime(markdown),
  };
}
