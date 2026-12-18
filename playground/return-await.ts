import { loadSection } from './fake-loader.ts';
import type { SectionKey } from '../src/data/sections.ts';

async function labelWithoutAwait(key: SectionKey): Promise<string> {
  try {
    return loadSection(key, 50);
  } catch {
    return 'fallback';
  }
}

async function labelWithAwait(key: SectionKey): Promise<string> {
  try {
    return await loadSection(key, 50);
  } catch {
    return 'fallback';
  }
}

console.log('with await:', await labelWithAwait('profile'));
try {
  console.log('without await:', await labelWithoutAwait('profile'));
} catch (error) {
  if (error instanceof Error) console.log('without await: escaped ->', error.message);
}
