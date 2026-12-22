import { describe, expect, it } from 'vitest';
import { SITE_CONFIG, whatsappUrl } from '@/lib/site-config';

describe('site config', () => {
  it('mantém o celular corrigido com 9 dígitos no link tel:', () => {
    expect(SITE_CONFIG.contact.mobileTel).toBe('+5543999346705');
    expect(SITE_CONFIG.contact.mobileLabel).toBe('(43) 99934-6705');
    expect(SITE_CONFIG.contact.landlineTel).toBe('+554333518889');
  });

  it('codifica corretamente mensagens do WhatsApp', () => {
    const url = whatsappUrl('Olá, Dr. Danilo! Preciso de avaliação.');
    expect(url).toContain('https://wa.me/5543999346705?text=');
    expect(url).not.toContain(' ');
  });
});
