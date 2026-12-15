import { AppUrls } from '../src/urls/app-urls.ts';
import { SectionCatalog } from '../src/data/sections.ts';

class StandUrls extends AppUrls {
  private readonly catalog: SectionCatalog;

  constructor(baseUrl: string, catalog: SectionCatalog) {
    this.catalog = catalog;
  }
}
