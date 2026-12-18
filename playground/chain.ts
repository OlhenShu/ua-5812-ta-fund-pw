import { loadSection } from './fake-loader.ts';

loadSection('news', 100)
  .then((label) => label.toUpperCase())
  .then((upper) => {
    console.log('step 1:', upper);
    return loadSection('events', 100);
  })
  .then((label) => console.log('step 2:', label));
