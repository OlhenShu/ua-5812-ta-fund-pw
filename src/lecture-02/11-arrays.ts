const tags: string[] = ['@smoke', '@regression'];
const timeouts: Array<number> = [5000, 10000, 30000];

tags.push('@news');
//tags.push(404); // помилка: Argument of type 'number' is not assignable to parameter of type 'string'

const upper = tags.map((tag) => tag.toUpperCase());
const longTimeouts = timeouts.filter((ms) => ms > 5000);
const newsTag = tags.find((tag) => tag === '@news');
const missingTag = tags.find((tag) => tag === '@ui');

console.log(upper);
console.log(longTimeouts);
console.log(newsTag, missingTag);
