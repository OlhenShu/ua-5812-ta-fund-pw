const user = { email: 'olena@greencity.ua', password: 'Qwerty_123' };

function buildLoginMessage(u: { email: string; password: string }) {
  return 'Logging in as ' + u.emial;
}

console.log(buildLoginMessage(user));
