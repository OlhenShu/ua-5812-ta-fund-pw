import { loadSection } from './fake-loader.ts';

const news = loadSection('news', 100);
console.log(news);
news
  .then((label) => console.log('fulfilled:', label))
  .finally(() => console.log('news: done'));

loadSection('profile', 200)
  .then((label) => console.log('fulfilled:', label))
  .catch((error: Error) => console.log('rejected:', error.message))
  .finally(() => console.log('profile: done'));
