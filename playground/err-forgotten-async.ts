import { loadSection } from './fake-loader.ts';

async function showNews(): Promise<void> {
  const label = await loadSection('news', 100);
  console.log(label);
}
showNews();

const label = loadSection('news', 100);
console.log(`Label: ${label}`);


const newLabel: string = await loadSection('news', 100);
console.log(newLabel);

async function isOnline(): Promise<boolean> {
  return false;
}

if(await isOnline()) {
  console.log('Online');
}


