import { loadSection } from './fake-loader.ts';

function elapsed(start: number): string {
  return `~${Math.round((Date.now() - start) / 100) * 100} ms`;
}

let start = Date.now();
const news = await loadSection('news', 300);
const events = await loadSection('events', 300);
console.log('sequential:', news, '|', events, elapsed(start));

start = Date.now();
const [places, about] = await Promise.all([
  loadSection('places', 300),
  loadSection('about', 300),
]);
console.log('Promise.all:', places, '|', about, elapsed(start));

start = Date.now();
try {
  await Promise.all([loadSection('news', 300), loadSection('profile', 100)]);
} catch (error) {
  if (error instanceof Error) {
    console.log('Promise.all rejected:', error.message, elapsed(start));
  }
}

const results = await Promise.allSettled([
  loadSection('news', 100),
  loadSection('profile', 100),
]);
for (const result of results) {
  if (result.status === 'fulfilled') {
    console.log('fulfilled:', result.value);
  } else {
    console.log('rejected:', String(result.reason));
  }
}
