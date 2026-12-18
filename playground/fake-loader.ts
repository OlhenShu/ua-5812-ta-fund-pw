import { sectionCatalog } from '../src/data/sections.ts';
import type { SectionKey } from '../src/data/sections.ts';

// Simulated section loading: after ms milliseconds returns the section label
// or rejects if the section requires signing in.
export function loadSection(key: SectionKey, ms: number): Promise<string> {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (sectionCatalog.get(key).requiresLogin) {
        reject(new Error(`Login required: ${key}`));
      } else {
        resolve(sectionCatalog.label(key, 'en'));
      }
    }, ms);
  });
}
