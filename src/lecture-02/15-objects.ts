type User = {
  firstName: string;
  email: string;
  password: string;
  city?: string;
};

const olena: User = {
  firstName: 'Olena',
  email: 'olena@greencity.ua',
  password: 'Qwerty_123',
};

const taras: User = {
  firstName: 'Taras',
  email: 'taras@greencity.ua',
  password: 'Secret_456',
  city: 'Lviv',
};

function describeUser(user: User): string {
  const city = user.city ?? 'unknown city';
  return `${user.firstName} <${user.email}>, ${city}`;
}

console.log(describeUser(olena));
console.log(describeUser(taras));
