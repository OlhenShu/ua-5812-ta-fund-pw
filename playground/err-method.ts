import { loadSection } from './fake-loader.ts';

const label = loadSection('news', 100);
console.log(label.toUpperCase());
