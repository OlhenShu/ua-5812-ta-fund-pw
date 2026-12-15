import { GreenCityUrls, UbsUrls } from '../src/urls/app-urls.ts';
import type { HasHomePage } from '../src/urls/app-urls.ts';

function printHomes(apps: HasHomePage[]): void {
  for (const app of apps) {
    console.log(app.home());
  }
}

printHomes([new GreenCityUrls(), new UbsUrls()]);
