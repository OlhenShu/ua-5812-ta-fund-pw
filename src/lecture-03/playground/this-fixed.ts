import { GreenCityUrls } from '../src/urls/app-urls.ts';
import type { SectionKey } from '../src/data/sections.ts';

const urls = new GreenCityUrls();
const keys: SectionKey[] = ['news', 'about'];

console.log(keys.map((key) => urls.section(key)));
