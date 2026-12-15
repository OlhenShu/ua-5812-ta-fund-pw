function buildEmail(name: string, domain: string = 'greencity.ua'): string {
  return `${name.toLowerCase()}@${domain}`;
}

buildEmail(42);
buildEmail();
buildEmail('Olena', 'test.com', 'extra');
