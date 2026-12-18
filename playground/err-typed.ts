import { loadSection } from './fake-loader.ts';

const label: string = loadSection('news', 100);
console.log(label);
