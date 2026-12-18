import { loadSection } from './fake-loader.ts';
import type { SectionKey } from '../src/data/sections.ts';

async function upperLabel(key: SectionKey): Promise<string> {
  try {
    const label = await loadSection(key, 100);
    return label.toUpperCase();
  } catch {
    return 'unavailable';
  }
}

for (const key of ['news', 'profile'] as const) {
  console.log(await upperLabel(key));
}
