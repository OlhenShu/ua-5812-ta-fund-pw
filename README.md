# TypeScript і Playwright

Репозиторій курсу `ua-5812-ta-fund-pw`.

Гілка `main` — карта курсу. Код кожної теми лежить на своїй гілці. На `topic-01`, `topic-02` і `topic-03` є спільний запуск: залежності, конфіг Playwright, згенерований тест, `npm test` і `npm run typecheck`.

## Гілки

| Гілка | Тема |
| --- | --- |
| `topic-01` | Базове налаштування Playwright і згенерований тест |
| `topic-02` | TypeScript. Частина 1: типи, функції, колекції, звуження |
| `topic-03` | TypeScript. Частина 2: ООП і модулі |

Після `git switch` у робочій папці лишається код вибраної гілки. Щоб знову відкрити цей опис, поверніться на `main`:

```powershell
git switch main
```

## Підготовка

Потрібен Node.js LTS. Залежності й браузер Playwright ставляться один раз: `node_modules` у гілки не входить.

```powershell
git switch topic-01
npm install
npx playwright install
```

## topic-01. Старт Playwright

Згенерований тест `tests/example.spec.ts` відкриває [TodoMVC](https://demo.playwright.dev/todomvc) і додає завдання.

```powershell
git switch topic-01
npm test
```

## topic-02. TypeScript. Частина 1

Приклади в `src/lecture-02/`. Частина файлів навмисно показує помилку компілятора або падає під час запуску. Повний порядок команд — у `src/lecture-02/README.md`.

```powershell
git switch topic-02
npm run lecture:verify
npm run typecheck
```

## topic-03. TypeScript. Частина 2 — ООП і модулі

Приклади в `src/lecture-03/`: класи, `this`, інтерфейси й модулі, які виконуються один раз. Повний порядок команд — у `src/lecture-03/README.md`.

```powershell
git switch topic-03
npx tsx src/lecture-03/playground/once/main.ts
npx tsx src/lecture-03/playground/demo-urls.ts
npm run typecheck
```

## Спільні команди

На кожній гілці з кодом:

```powershell
npm test
npm run typecheck
```

`npm test` запускає згенерований Playwright-тест. `npm run typecheck` перевіряє TypeScript і пропускає приклади, які мають показувати помилку.
