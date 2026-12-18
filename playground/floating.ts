import { loadSection } from './fake-loader.ts';
import type { SectionKey } from '../src/data/sections.ts';

const loaded: string[] = [];

async function loadAll(keys: SectionKey[]): Promise<void> {
  for (const key of keys) {
    loaded.push(await loadSection(key, 100));
  }
}

await loadAll(['news', 'events']);
console.log('loaded:', loaded);
