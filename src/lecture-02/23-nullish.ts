function describeRetries(retries?: number): string {
  return `retries: ${retries ?? 3}`;
}

console.log(describeRetries(1));
console.log(describeRetries(undefined));
console.log(describeRetries(0));
