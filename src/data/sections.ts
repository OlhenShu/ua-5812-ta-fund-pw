import type { Language } from './site.ts';

export type SectionKey = 'news' | 'events' | 'places' | 'about' | 'profile';

export interface LocalizedText {
  readonly uk: string;
  readonly en: string;
}

export interface Section {
  readonly key: SectionKey;
  readonly path: string;
  readonly label: LocalizedText;
  readonly requiresLogin?: boolean;
}

export const sections: readonly Section[] = [
  { key: 'news', path: '/greenCity/news', label: { uk: 'Еко новини', en: 'Eco news' } },
  { key: 'events', path: '/greenCity/events', label: { uk: 'Події', en: 'Events' } },
  { key: 'places', path: '/greenCity/places', label: { uk: 'Карта', en: 'Places' } },
  { key: 'about', path: '/greenCity/about', label: { uk: 'Про нас', en: 'About us' } },
  {
    key: 'profile',
    path: '/greenCity/profile',
    label: { uk: 'Мій кабінет', en: 'My space' },
    requiresLogin: true,
  },
];

export class SectionCatalog {
  private readonly items: readonly Section[];

  constructor(items: readonly Section[]) {
    this.items = items;
  }

  get(key: SectionKey): Section {
    const section = this.items.find((item) => item.key === key);
    if (section === undefined) {
      throw new Error(`Unknown section: ${key}`);
    }
    return section;
  }

  label(key: SectionKey, lang: Language): string {
    return this.get(key).label[lang];
  }

  publicKeys(): SectionKey[] {
    return this.items.filter((item) => !item.requiresLogin).map((item) => item.key);
  }
}

export const sectionCatalog = new SectionCatalog(sections);
