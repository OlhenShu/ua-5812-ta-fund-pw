function buildEmail(name: string, domain: string = 'greencity.ua'): string {
  return `${name.toLowerCase()}@${domain}`;
}

function buildGreeting(name: string, city?: string): string {
  if (city === undefined) {
    return `Hello, ${name}!`;
  }
  return `Hello, ${name} from ${city}!`;
}

const isValidPassword = (password: string): boolean =>
  password.length >= 8 && /\d/.test(password);

function logStep(step: string): void {
  console.log(`[step] ${step}`);
}

logStep('prepare test data');
console.log(buildEmail('Olena'));
console.log(buildEmail('Olena', 'test.com'));
console.log(buildGreeting('Olena'));
console.log(buildGreeting('Olena', 'Lviv'));
console.log(isValidPassword('Qwerty_123'), isValidPassword('qwerty'));
