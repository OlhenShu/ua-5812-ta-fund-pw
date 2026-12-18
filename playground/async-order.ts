import { setTimeout as delay } from 'node:timers/promises';

async function openNews(): Promise<string> {
  console.log('B: openNews starts');
  await delay(100);
  console.log('D: page loaded');
  return 'Eco news';
}

console.log('A: before call');
const result = openNews();
console.log('C: after call', result);
console.log('E:', await result);
