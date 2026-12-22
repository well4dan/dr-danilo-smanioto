import { describe, expect, it } from 'vitest';
import { MAX_UPLOAD_BYTES, validateImageUpload } from '@/lib/blog/upload-validator';

describe('upload validator (magic bytes)', () => {
  it('aceita JPEG real', () => {
    const jpeg = new Uint8Array([0xff, 0xd8, 0xff, 0xe0, 0x00, 0x10, 0x4a, 0x46, 0x49, 0x46, 0x00, 0x01]);
    const result = validateImageUpload(jpeg, 'capa.jpg');
    expect(result.mime).toBe('image/jpeg');
    expect(result.ext).toBe('jpg');
    expect(result.safeFilename).toMatch(/^[0-9a-f-]+\.jpg$/);
  });

  it('aceita PNG real', () => {
    const png = new Uint8Array([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 0x00, 0x00, 0x00, 0x0d]);
    const result = validateImageUpload(png, 'capa.png');
    expect(result.mime).toBe('image/png');
  });

  it('rejeita SVG e HTML disfarçados com extensão .jpg', () => {
    const fakeSvg = new TextEncoder().encode('<svg xmlns="http://www.w3.org/2000/svg" onload="alert(1)"></svg>');
    expect(() => validateImageUpload(fakeSvg, 'capa.jpg')).toThrow();
    expect(() => validateImageUpload(fakeSvg, 'vetor.svg')).toThrow();
  });

  it('rejeita arquivo acima de 5 MB', () => {
    const big = new Uint8Array(MAX_UPLOAD_BYTES + 1);
    big[0] = 0xff;
    big[1] = 0xd8;
    big[2] = 0xff;
    expect(() => validateImageUpload(big, 'grande.jpg')).toThrow();
  });
});
