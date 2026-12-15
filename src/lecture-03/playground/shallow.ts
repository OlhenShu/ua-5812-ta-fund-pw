import type { SectionKey } from '../src/data/sections.ts';

interface ShallowSection {
  readonly key: SectionKey;
  readonly label: { uk: string; en: string };
}

const news: ShallowSection = {
  key: 'news',
  label: { uk: 'Еко новини', en: 'Eco news' },
};

news.label.uk = 'Новини';
console.log(news.label);
