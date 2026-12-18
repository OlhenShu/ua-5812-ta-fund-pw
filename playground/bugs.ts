import { loadSection } from './fake-loader.ts';
import type { SectionKey } from '../src/data/sections.ts';

async function labelOf(key: SectionKey): Promise<string> {
  try {
    return loadSection(key, 100);
  } catch {
    return 'unavailable';
  }
}

async function report(keys: SectionKey[]): Promise<string[]> {
  const lines: string[] = [];
  keys.forEach(async (key) => {
    lines.push(`${key}: ${await labelOf(key)}`);
  });
  return lines;
}

const lines = report(['news', 'profile']);
console.log(lines.length, 'lines');
