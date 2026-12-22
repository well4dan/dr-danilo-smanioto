import crypto from 'node:crypto';
import { ValidationError } from '@/lib/errors';

export const MAX_UPLOAD_BYTES = 5 * 1024 * 1024; // 5 MB

export type DetectedImageType = {
  mime: 'image/jpeg' | 'image/png' | 'image/webp' | 'image/avif';
  ext: 'jpg' | 'png' | 'webp' | 'avif';
};

export function detectImageTypeByMagicBytes(buffer: Uint8Array): DetectedImageType | null {
  if (buffer.length < 12) return null;

  // JPEG: FF D8 FF
  if (buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff) {
    return { mime: 'image/jpeg', ext: 'jpg' };
  }

  // PNG: 89 50 4E 47 0D 0A 1A 0A
  if (
    buffer[0] === 0x89 &&
    buffer[1] === 0x50 &&
    buffer[2] === 0x4e &&
    buffer[3] === 0x47 &&
    buffer[4] === 0x0d &&
    buffer[5] === 0x0a &&
    buffer[6] === 0x1a &&
    buffer[7] === 0x0a
  ) {
    return { mime: 'image/png', ext: 'png' };
  }

  // WebP: RIFF....WEBP
  const riff = String.fromCharCode(buffer[0] ?? 0, buffer[1] ?? 0, buffer[2] ?? 0, buffer[3] ?? 0);
  const webp = String.fromCharCode(buffer[8] ?? 0, buffer[9] ?? 0, buffer[10] ?? 0, buffer[11] ?? 0);
  if (riff === 'RIFF' && webp === 'WEBP') {
    return { mime: 'image/webp', ext: 'webp' };
  }

  // AVIF: ....ftypavif / ftypmif1
  const ftyp = String.fromCharCode(buffer[4] ?? 0, buffer[5] ?? 0, buffer[6] ?? 0, buffer[7] ?? 0);
  const brand = String.fromCharCode(buffer[8] ?? 0, buffer[9] ?? 0, buffer[10] ?? 0, buffer[11] ?? 0);
  if (ftyp === 'ftyp' && (brand === 'avif' || brand === 'avis' || brand === 'mif1')) {
    return { mime: 'image/avif', ext: 'avif' };
  }

  return null;
}

export function validateImageUpload(buffer: Uint8Array, originalName: string): {
  mime: DetectedImageType['mime'];
  ext: DetectedImageType['ext'];
  safeFilename: string;
} {
  if (buffer.byteLength === 0) {
    throw new ValidationError('O arquivo enviado está vazio.');
  }

  if (buffer.byteLength > MAX_UPLOAD_BYTES) {
    throw new ValidationError('A imagem excede o limite máximo de 5 MB.');
  }

  const lower = originalName.toLowerCase();
  if (lower.endsWith('.svg') || lower.endsWith('.html') || lower.endsWith('.htm') || lower.endsWith('.js')) {
    throw new ValidationError('Formato não permitido. Envie apenas JPEG, PNG, WebP ou AVIF.');
  }

  // Bloqueio extra caso um payload HTML/SVG seja disfarçado com extensão .jpg
  const headText = new TextDecoder('utf-8', { fatal: false }).decode(buffer.slice(0, 128)).toLowerCase();
  if (headText.includes('<svg') || headText.includes('<script') || headText.includes('<!doctype html')) {
    throw new ValidationError('Conteúdo de arquivo inválido. Envie uma imagem real.');
  }

  const detected = detectImageTypeByMagicBytes(buffer);
  if (!detected) {
    throw new ValidationError('Tipo de arquivo não reconhecido. Use JPEG, PNG, WebP ou AVIF reais.');
  }

  return {
    ...detected,
    safeFilename: `${crypto.randomUUID()}.${detected.ext}`,
  };
}
