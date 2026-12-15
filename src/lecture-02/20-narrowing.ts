function formatTimeout(timeout: number | string): string {
  if (typeof timeout === 'number') {
    return `${timeout} ms`;
  }
  return timeout.trim();
}

console.log(formatTimeout(5000));
console.log(formatTimeout('  30s  '));
