import type { Section } from '../src/data/sections.ts';

const profile: Section = {
  key: 'profile',
  path: '/greenCity/profile',
  label: { uk: 'Мій кабінет', en: 'My space' },
  requireLogin: true,
};
console.log(profile.key);
