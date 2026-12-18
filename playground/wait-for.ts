import { setTimeout as delay } from 'node:timers/promises';

async function waitFor(
  check: () => Promise<boolean>,
  timeoutMs: number,
  intervalMs: number,
): Promise<void> {
  const deadline = Date.now() + timeoutMs;
  while (!(await check())) {
    if (Date.now() >= deadline) {
      throw new Error(`Condition not met within ${timeoutMs} ms`);
    }
    await delay(intervalMs);
  }
}

let published = false;
setTimeout(() => {
  published = true;
}, 350);

async function isPublished(): Promise<boolean> {
  return published;
}

const start = Date.now();
await waitFor(isPublished, 1000, 100);
console.log(`published after ~${Math.round((Date.now() - start) / 100) * 100} ms`);

try {
  await waitFor(async () => false, 300, 100);
} catch (error) {
  if (error instanceof Error) console.log('timeout:', error.message);
}
