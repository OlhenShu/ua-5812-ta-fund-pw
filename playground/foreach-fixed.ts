import { loadSection } from './fake-loader.ts';
import { sectionCatalog } from '../src/data/sections.ts';

const keys = sectionCatalog.publicKeys();

const oneByOne: string[] = [];
for (const key of keys) {
  oneByOne.push(await loadSection(key, 100));
}
console.log('for...of:', oneByOne);

const together = await Promise.all(keys.map((key) => loadSection(key, 100)));
console.log('Promise.all + map:', together);
