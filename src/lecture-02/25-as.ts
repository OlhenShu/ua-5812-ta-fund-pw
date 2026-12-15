type User = { firstName: string; email: string; password: string };

const user = { firstName: 'Ivan' } as User;
console.log(user.email.toLowerCase());
