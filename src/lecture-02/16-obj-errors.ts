type User = {
  firstName: string;
  email: string;
  password: string;
  city?: string;
};

const broken: User = {
  firstName: 'Ivan',
  email: 'ivan@greencity.ua',
};

const withTypo: User = {
  firstName: 'Ivan',
  email: 'ivan@greencity.ua',
  password: 'Pass_789',
  ctiy: 'Odesa',
};
