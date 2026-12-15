# Приклади з лекції: TypeScript. Частина 2 — ООП і модулі (topic 3)

Джерело: `topic-03-typescript-oop-modules (1).html`

```
src/lecture-03/
  src/data/site.ts, sections.ts   # модулі даних
  src/urls/app-urls.ts            # класи URL + інтерфейс HasHomePage
  playground/                     # експерименти з лекції
```

## Cursor: порядок запуску

Термінал у **корені проєкту**.

### 1. Модулі виконуються один раз
```powershell
npx tsx src/lecture-03/playground/once/main.ts
```

### 2. Класи / private / this
```powershell
npx tsx src/lecture-03/playground/oop.ts
npx tsx src/lecture-03/playground/private-runtime.ts
npx tsx src/lecture-03/playground/this-lost.ts
npx tsx src/lecture-03/playground/this-fixed.ts
```

### 3. Інтерфейси, readonly, структурна типізація
```powershell
npx tsx src/lecture-03/playground/shallow.ts
npx tsx src/lecture-03/playground/structural.ts
npx tsx src/lecture-03/playground/contracts.ts
npx tsx src/lecture-03/playground/homes.ts
```

### 4. Готовий демо-модуль проєкту
```powershell
npx tsx src/lecture-03/playground/demo-urls.ts
```

### 5. Очікувані помилки (tsc / runtime)
```powershell
npx tsc --noEmit --pretty false --ignoreConfig --strict src/lecture-03/playground/err.ts
npx tsc --noEmit --pretty false --ignoreConfig --strict src/lecture-03/playground/excess.ts
npx tsc --noEmit --pretty false --ignoreConfig --strict src/lecture-03/playground/stand.ts
npx tsc --noEmit --pretty false --ignoreConfig --strict src/lecture-03/playground/abstract.ts
```
