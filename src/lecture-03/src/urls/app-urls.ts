import { BASE_URL } from '../data/site.ts';
import { sectionCatalog } from '../data/sections.ts';
import type { SectionKey } from '../data/sections.ts';

export interface HasHomePage {
  home(): string;
}

export class AppUrls {
  protected readonly baseUrl: string;

  constructor(baseUrl: string = BASE_URL) {
    this.baseUrl = baseUrl;
  }

  protected build(path: string): string {
    return `${this.baseUrl}/#${path}`;
  }
}

export class GreenCityUrls extends AppUrls implements HasHomePage {
  home(): string {
    return this.build('/greenCity');
  }

  section(key: SectionKey): string {
    return this.build(sectionCatalog.get(key).path);
  }
}

export class UbsUrls extends AppUrls implements HasHomePage {
  home(): string {
    return this.build('/ubs');
  }
}
