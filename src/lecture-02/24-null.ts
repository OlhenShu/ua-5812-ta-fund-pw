type TestUser = {
  email: string;
  phone: string | null;
};

function getPhoneDigits(user: TestUser): string {
  if (user.phone === null) {
    return 'no phone';
  }
  return user.phone.replace(/\D/g, '');
}

console.log(getPhoneDigits({ email: 'a@greencity.ua', phone: '+38 (067) 123-45-67' }));
console.log(getPhoneDigits({ email: 'b@greencity.ua', phone: null }));
