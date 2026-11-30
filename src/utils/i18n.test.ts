import { describe, it, beforeEach, vi, expect } from 'vitest';
import { getSavedLanguage, setLanguage, onLanguageChange, t } from './i18n';

const storageMock = (() => {
  let store: Record<string, string> = {};
  return {
    getItem: (key: string) => store[key] ?? null,
    setItem: (key: string, value: string) => {
      store[key] = value;
    },
    clear: () => {
      store = {};
    },
  };
})();

vi.stubGlobal('localStorage', storageMock);
vi.stubGlobal('document', { documentElement: { lang: '' } });

describe('i18n localization utility', () => {
  beforeEach(() => {
    localStorage.clear();
    document.documentElement.lang = '';
  });

  it('return "en" by default when localStorage i empty or invalid', () => {
    expect(getSavedLanguage()).toBe('en');
    localStorage.setItem('art-gallery-lang', 'fr');
    expect(getSavedLanguage()).toBe('en');
  });

  it('saved selected language to localStorage and updates html lang attribute', () => {
    setLanguage('be');
    expect(getSavedLanguage()).toBe('be');
    expect(document.documentElement.lang).toBe('be');
  });

  it('transleted string for our languages', () => {
    setLanguage('en');
    expect(t('nav.gallery')).toBe('Gallery');
    setLanguage('ru');
    expect(t('nav.gallery')).toBe('Галерея');
    setLanguage('be');
    expect(t('nav.gallery')).toBe('Галерэя');
  });

  it('on languages change', () => {
    const listener = vi.fn();
    const unsubscribe = onLanguageChange(listener);

    setLanguage('ru');
    expect(listener).toHaveBeenCalledTimes(1);
    expect(listener).toHaveBeenCalledWith('ru');

    unsubscribe();
    setLanguage('be');
    expect(listener).toHaveBeenCalledTimes(1);
  });
});
