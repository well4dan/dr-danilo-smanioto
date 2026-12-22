import { describe, expect, it } from 'vitest';
import { renderSafeMarkdown } from '@/lib/blog/markdown';

describe('markdown sanitizer (anti-XSS)', () => {
  it('remove tags script, iframe, svg e atributos onerror', () => {
    const payload = [
      '## Título seguro',
      '',
      '<script>alert("xss")</script>',
      '<img src=x onerror="alert(1)" />',
      '<svg onload="alert(2)"></svg>',
      '<iframe src="https://evil.example"></iframe>',
      'Parágrafo legítimo.',
    ].join('\n');

    const { html, toc } = renderSafeMarkdown(payload);
    expect(html).not.toContain('<script');
    expect(html).not.toContain('onerror');
    expect(html).not.toContain('<svg');
    expect(html).not.toContain('<iframe');
    expect(html).toContain('Parágrafo legítimo.');
    expect(toc).toEqual([{ id: 'titulo-seguro', text: 'Título seguro', level: 2 }]);
  });

  it('bloqueia links javascript: e adiciona rel="noopener noreferrer" em links externos', () => {
    const payload = '[malicioso](javascript:alert(1)) e [UEL](https://www.uel.br/)';
    const { html } = renderSafeMarkdown(payload);
    expect(html).not.toContain('javascript:');
    expect(html).toContain('href="https://www.uel.br/"');
    expect(html).toContain('rel="noopener noreferrer"');
    expect(html).toContain('target="_blank"');
  });
});
