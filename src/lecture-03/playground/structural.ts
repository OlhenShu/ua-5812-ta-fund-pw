import type { HasHomePage } from '../src/urls/app-urls.ts';

class LocalStand {
  home(): string {
    return 'http://localhost:4200/#/greenCity';
  }
}

const fake = { home: () => 'https://example.test/#/greenCity' };

function homePages(apps: HasHomePage[]): string[] {
  return apps.map((app) => app.home());
}

console.log(homePages([new LocalStand(), fake]));
