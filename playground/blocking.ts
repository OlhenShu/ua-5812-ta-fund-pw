function busyWait(ms: number): void {
  const end = Date.now() + ms;
  while (Date.now() < end) {
    // the thread is busy and cannot do anything else
  }
}

function since(start: number): string {
  return `~${Math.round((Date.now() - start) / 100) * 100} ms`;
}

const start = Date.now();
setTimeout(() => console.log('timer (100 ms):', since(start)), 100);
busyWait(1000);
console.log('busy wait done:', since(start));
