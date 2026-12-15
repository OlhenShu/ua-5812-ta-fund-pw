import { GreenCityUrls } from '../src/urls/app-urls.ts';
import { sectionCatalog } from '../src/data/sections.ts';

const urls = new GreenCityUrls();
const localUrls = new GreenCityUrls('http://localhost:4200');

console.log(urls.home());
console.log(urls.section('places'));
console.log(localUrls.section('places'));
console.log(sectionCatalog.label('places', 'uk'), '/', sectionCatalog.label('places', 'en'));
console.log(sectionCatalog.publicKeys());
