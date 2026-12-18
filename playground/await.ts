import { loadSection } from './fake-loader.ts';
import type { SectionKey } from '../src/data/sections.ts';

async function describeSection(key: SectionKey): Promise<string> {
  try {
    const label = await loadSection(key, 100);
    return `${key}: ${label}`;
  } catch (error) {
    if (error instanceof Error) {
      return `${key}: failed (${error.message})`;
    }
    throw error;
  }
}

console.log(await describeSection('news'));
console.log(await describeSection('profile'));
