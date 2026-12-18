import { loadSection } from './fake-loader.ts';

async function showTwo(): Promise<void> {
  const news = await loadSection('news', 100);
  console.log('step 1:', news.toUpperCase());
  const events = await loadSection('events', 100);
  console.log('step 2:', events);
}

await showTwo();
