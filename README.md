# topic-05 — Playwright Test Runner

Гілка від спільного Playwright-каркаса (`topic-01`). Тут лежить навчальний набір із семи тестів, демонстрації раннера і локальна тудушка, на яку можна перемкнути ті самі сценарії.

Конспект лекції перевіряє відкритий демозастосунок [TodoMVC](https://demo.playwright.dev/todomvc/). Локальна апка повторює ті самі селектори: поле `What needs to be done?`, `todo-item`, `todo-title` і фільтри All / Active / Completed.

Усі команди — з **кореня проєкту**.

## Що де лежить

```
app/                              локальна тудушка
server.mjs                        сервер апки, порт 4173
tests/adding.spec.ts              3 тести додавання
tests/completing.spec.ts          2 тести позначки виконання
tests/filters.spec.ts             2 тести фільтрів
playwright.config.ts              основний конфіг, проєкт chromium
playwright.examples.config.ts     конфіг для прикладів з examples/
playwright.projects.config.ts     набори smoke і regression як проєкти
examples/                         демонстрації раннера з лекції
release.txt                       перелік для --test-list
.github/workflows/tests.yml       smoke після push, усі тести за розкладом, ручний запуск
.github/workflows/scheduled-tests.yml
smoke.cmd                         запуск @smoke з Планувальника завдань Windows
```

Зараз тести відкривають повну адресу `https://demo.playwright.dev/todomvc/`. Локальна апка для цього запуску не потрібна: достатньо інтернету.

## Підготовка

Потрібен Node.js LTS.

```powershell
git switch topic-05
npm ci
npx playwright install
```

`npm ci` ставить Playwright, TypeScript і `tsx`. Браузер потрібен для тестів. Локальна апка працює без браузера Playwright.

## Як стартувати апку

Сервер віддає файли з теки `app/`.

```powershell
npm start
```

У терміналі з’явиться рядок:

```
Todo app: http://127.0.0.1:4173
```

Відкрийте цю адресу в браузері. Сервер слухає лише `127.0.0.1`, тож з іншого комп’ютера сторінка не відкриється. Зупинити сервер: `Ctrl+C` у тому ж терміналі.

Порт за замовчуванням — `4173`. Інший порт задають змінною `PORT` **до** запуску:

```powershell
$env:PORT = 3000
npm start
```

Тоді апка буде на `http://127.0.0.1:3000`. Після зміни порту тести теж мають відкривати нову адресу.

Список справ зберігається в `localStorage` браузера під ключем `ua-5812-todos`. Щоб почати з порожньої сторінки, очистіть дані сайту або відкрийте апку в приватному вікні.

## Як змінити лінк у тестах

Адреса зараз записана в кожному файлі окремо:

```typescript
await page.goto('https://demo.playwright.dev/todomvc/');
```

Цей рядок є в `beforeEach` трьох навчальних файлів:

- `tests/adding.spec.ts`
- `tests/completing.spec.ts`
- `tests/filters.spec.ts`

і ще в демонстрації `examples/skip-webkit.spec.ts`.

Щоб тести ходили на локальну апку, спочатку запустіть `npm start`, потім у цих файлах замініть адресу на:

```typescript
await page.goto('http://127.0.0.1:4173/');
```

Якщо сервер запущено на іншому порту, підставте його в URL. Після заміни `npm test` перевіряє вже локальну сторінку. Якщо сервер не запущений, тести впадуть на `page.goto`.

Повернутися на демо можна тією самою заміною у зворотний бік.

## Як налаштувати лінк глобально

Повну адресу в кожному `goto` зручно замінити одним значенням у конфігурації. Для цього в `playwright.config.ts` додають `baseURL`:

```typescript
import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  reporter: [['list'], ['html', { open: 'never' }]],
  use: {
    baseURL: 'http://127.0.0.1:4173',
  },
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
  ],
});
```

Після цього в тестах лишають відносний шлях:

```typescript
await page.goto('/');
```

Playwright сам склеїть `baseURL` і `'/'` в `http://127.0.0.1:4173/`. Щоб знову перевіряти демо, змініть лише `baseURL`:

```typescript
use: {
  baseURL: 'https://demo.playwright.dev/todomvc',
},
```

і залиште `page.goto('/')`.

Важливо: `baseURL` діє лише на **відносні** шляхи. Поки в тесті стоїть повна адреса `https://demo.playwright.dev/todomvc/`, значення з конфіга ігнорується. Тому глобальне налаштування — це два кроки: `baseURL` у конфігу і `page.goto('/')` у тестах.

`baseURL` можна задати і для одного проєкту:

```typescript
projects: [
  {
    name: 'chromium',
    use: {
      ...devices['Desktop Chrome'],
      baseURL: 'http://127.0.0.1:4173',
    },
  },
],
```

Для прикладів з теки `examples/` окремий файл `playwright.examples.config.ts`. Якщо ці тести теж мають відкривати локальну апку, додайте `baseURL` і туди.

Щоб раннер сам піднімав апку перед тестами, у той самий конфіг додають `webServer`:

```typescript
webServer: {
  command: 'npm run start',
  url: 'http://127.0.0.1:4173',
  reuseExistingServer: !process.env.CI,
},
```

Тоді `npm test` запускає сервер, чекає відповіді на `url` і лише потім відкриває сторінку. `reuseExistingServer: !process.env.CI` локально підхоплює вже запущений `npm start`. На CI сервер стартує заново.

Адресу можна тримати в змінній середовища, щоб не правити конфіг під кожне середовище:

```typescript
use: {
  baseURL: process.env.BASE_URL ?? 'http://127.0.0.1:4173',
},
```

Запуск на демо без зміни файлу:

```powershell
$env:BASE_URL = 'https://demo.playwright.dev/todomvc'
npm test
```

## npm-скрипти

| Команда | Що робить |
| --- | --- |
| `npm start` | Локальна тудушка на `http://127.0.0.1:4173` |
| `npm test` | Усі 7 навчальних тестів |
| `npm run test:smoke` | Тести з тегом `@smoke` |
| `npm run test:regression` | Тести з тегом `@regression` |
| `npm run test:examples` | Демонстрації з `examples/` |
| `npm run typecheck` | `tsc --noEmit` |

Щоб додати прапорець Playwright до npm-скрипта, поставте `--`:

```powershell
npm run test:smoke -- --headed
npm run test:smoke -- tests/adding.spec.ts
```

У PowerShell `--` після `npm run` інколи з’їдається. Тоді надійніше так:

```powershell
cmd /c "npm run test:smoke -- --list"
```

## Тести

Перелік без запуску:

```powershell
npx playwright test --list
```

Один файл або один тест:

```powershell
npx playwright test tests/adding.spec.ts
npx playwright test adding.spec.ts:8 --headed
```

Відбір за тегом у PowerShell беріть у лапки:

```powershell
npx playwright test --grep "@smoke"
npx playwright test --grep "@regression" --grep-invert Filters
```

Набори як проєкти:

```powershell
npx playwright test -c playwright.projects.config.ts --project=smoke
npx playwright test -c playwright.projects.config.ts --project=regression
```

Перелік із файлу:

```powershell
npx playwright test --test-list release.txt --list
```

Після прогону звіт лежить у `playwright-report/`. Відкрити його:

```powershell
npx playwright show-report
```

## Приклади з лекції

Вони лежать в `examples/`, щоб не змішуватися з сімома навчальними тестами. Запускайте їх через окремий конфіг:

```powershell
npx playwright test -c playwright.examples.config.ts cart.spec.ts --workers=1
npx playwright test -c playwright.examples.config.ts cart.spec.ts -g "has a" --workers=1
npx playwright test -c playwright.examples.config.ts hooks.spec.ts --workers=1
npx playwright test -c playwright.examples.config.ts annotations.spec.ts --workers=1
npx playwright test -c playwright.examples.config.ts only.spec.ts --forbid-only
npx playwright test -c playwright.examples.config.ts hooks-before-all-page.spec.ts
npx playwright test -c playwright.examples.config.ts skip-webkit.spec.ts
```

`hooks-before-all-page.spec.ts` навмисно падає: фікстура `page` недоступна в `beforeAll`.

## CI

`.github/workflows/tests.yml` після push на `main` ганяє `@smoke`, у будні о 6:17 за Києвом — усі тести, а вручну можна обрати тег. `.github/workflows/scheduled-tests.yml` — окремий розклад на всі тести.

Поки тести відкривають публічне демо, CI не потребує локальної апки. Якщо перемкнути тести на `127.0.0.1`, у workflow треба або додати `webServer`, або підняти `npm start` окремим кроком.
