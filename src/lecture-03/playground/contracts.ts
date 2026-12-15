import { GreenCityUrls } from '../src/urls/app-urls.ts';
import type { HasHomePage } from '../src/urls/app-urls.ts';
import type { SectionKey } from '../src/data/sections.ts';

interface HasSections extends HasHomePage {
  section(key: SectionKey): string;
}

function siteMap(app: HasSections, keys: SectionKey[]): string[] {
  return [app.home(), ...keys.map((key) => app.section(key))];
}

console.log(siteMap(new GreenCityUrls(), ['news', 'events']));
