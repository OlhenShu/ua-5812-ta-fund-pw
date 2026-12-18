import { loadSection } from './fake-loader.ts';
import { sectionCatalog } from '../src/data/sections.ts';

const labels: string[] = [];
sectionCatalog.publicKeys().forEach(async (key) => {
  labels.push(await loadSection(key, 100));
});
console.log('after forEach:', labels);
