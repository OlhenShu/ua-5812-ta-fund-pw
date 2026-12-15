let browserName = 'chromium';   // string
const projectName = 'chromium'; // 'chromium'
let retries = 2;                // number
const tags = ['@smoke', '@regression']; // string[]

browserName = 'firefox';
// browserName = 42; // помилка: Type 'number' is not assignable to type 'string'

console.log(typeof browserName, typeof projectName, typeof retries, Array.isArray(tags));
