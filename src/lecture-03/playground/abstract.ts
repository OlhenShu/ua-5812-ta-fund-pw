export abstract class BaseUrls {
  protected readonly baseUrl: string;

  constructor(baseUrl: string) {
    this.baseUrl = baseUrl;
  }

  abstract home(): string;

  protected build(path: string): string {
    return `${this.baseUrl}/#${path}`;
  }
}

class UbsUrls extends BaseUrls {
  home(): string {
    return this.build('/ubs');
  }
}

class BrokenUrls extends BaseUrls {}

const base = new BaseUrls('http://localhost:4200');
console.log(new UbsUrls('http://localhost:4200').home());
