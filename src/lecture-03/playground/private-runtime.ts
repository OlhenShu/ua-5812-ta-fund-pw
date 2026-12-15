class TestUser {
  private readonly email: string;
  readonly #password: string;

  constructor(email: string, password: string) {
    this.email = email;
    this.#password = password;
  }

  maskedPassword(): string {
    return '*'.repeat(this.#password.length);
  }
}

const user = new TestUser('student@example.com', 'qwerty123');
console.log(user);
console.log(user.maskedPassword());
