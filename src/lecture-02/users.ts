type Role = 'user' | 'admin';

type RegistrationData = {
  firstName: string;
  email: string;
  password: string;
  role: Role;
};

function createUser(firstName: string, index: number, role: Role = 'user'): RegistrationData {
  return {
    firstName,
    email: `${firstName.toLowerCase()}.${index}@greencity.test`,
    password: `${firstName}_Pass${index}`,
    role,
  };
}

function createUsers(names: string[]): RegistrationData[] {
  return names.map((name, index) => createUser(name, index + 1));
}

function validateUser(user: RegistrationData): string[] {
  const errors: string[] = [];
  if (user.firstName.trim().length === 0) {
    errors.push('firstName is empty');
  }
  if (!user.email.includes('@')) {
    errors.push('email has no @');
  }
  if (user.password.length < 8) {
    errors.push('password is shorter than 8 characters');
  }
  return errors;
}

function formatReport(user: RegistrationData): string {
  const errors = validateUser(user);
  const status = errors.length === 0 ? 'OK' : errors.join('; ');
  return `${user.email} [${user.role}] -> ${status}`;
}

const users = createUsers(['Olena', 'Taras', 'Al']);
users.push(createUser('Admin', 99, 'admin'));

const broken: RegistrationData = { firstName: ' ', email: 'no-at-sign', password: '123', role: 'user' };
users.push(broken);

for (const user of users) {
  console.log(formatReport(user));
}
