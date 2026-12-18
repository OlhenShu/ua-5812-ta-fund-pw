async function step(): Promise<void> {
  console.log('C: step starts');
  await Promise.resolve();
  console.log('D: step continues');
}

console.log('A: start');
setTimeout(() => console.log('B: timeout'), 0);
step();
Promise.resolve().then(() => console.log('E: then'));
console.log('F: end');
