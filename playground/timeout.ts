import { setTimeout as delay } from 'node:timers/promises';
import { loadSection } from './fake-loader.ts';

async function failAfter(ms: number): Promise<never> {
  await delay(ms);
  throw new Error(`Timed out after ${ms} ms`);
}

function withTimeout<T>(work: Promise<T>, ms: number): Promise<T> {
  return Promise.race([work, failAfter(ms)]);
}

console.log(await withTimeout(loadSection('news', 100), 500));
try {
  await withTimeout(loadSection('events', 800), 300);
} catch (error) {
  if (error instanceof Error) console.log('race:', error.message);
}
