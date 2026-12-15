# Приклади з лекції: TypeScript. Частина 1

## Що за чим у Cursor

1. Відкрий термінал у корені проєкту (`Ctrl+`` `).
2. Подивись помилку типів у окремому файлі (червоні підказки в редакторі або `tsc`).
3. Запусти «живий» приклад через `npx tsx`.
4. У кінці — Playwright smoke.

### A. Демо помилок компілятора (мають падати на `tsc`)

```powershell
# з кореня проєкту (не з src/lecture-02)
npx tsc --noEmit --pretty false --ignoreConfig --strict src/lecture-02/01-js-bug.ts
npx tsc --noEmit --pretty false --ignoreConfig --strict src/lecture-02/09-fn-errors.ts
npx tsc --noEmit --pretty false --ignoreConfig --strict src/lecture-02/10-return-type.ts
npx tsc --noEmit --pretty false --ignoreConfig --strict src/lecture-02/12-find.ts
npx tsc --noEmit --pretty false --ignoreConfig --strict src/lecture-02/16-obj-errors.ts
npx tsc --noEmit --pretty false --ignoreConfig --strict src/lecture-02/19-union-err.ts
npx tsc --noEmit --pretty false --ignoreConfig --strict src/lecture-02/21-narrowing-err.ts
npx tsc --noEmit --pretty false --ignoreConfig --strict src/lecture-02/26-widening.ts
```

### B. Runtime-пастки (компілюються / або майже, але падають у runtime)

```powershell
npx tsx src/lecture-02/02-erasure.ts
npx tsx src/lecture-02/06-any-unknown.ts
npx tsx src/lecture-02/25-as.ts
```

### C. Робочі приклади (порядок як у лекції)

```powershell
npx tsx src/lecture-02/03-variables.ts
npx tsx src/lecture-02/04-var.ts
npx tsx src/lecture-02/05-inference.ts
npx tsx src/lecture-02/07-unknown.ts
npx tsx src/lecture-02/08-functions.ts
npx tsx src/lecture-02/11-arrays.ts
npx tsx src/lecture-02/13-find-fixed.ts
npx tsx src/lecture-02/14-tuple.ts
npx tsx src/lecture-02/15-objects.ts
npx tsx src/lecture-02/17-nested.ts
npx tsx src/lecture-02/18-union.ts
npx tsx src/lecture-02/20-narrowing.ts
npx tsx src/lecture-02/22-or-vs-nullish.ts
npx tsx src/lecture-02/23-nullish.ts
npx tsx src/lecture-02/24-null.ts
npx tsx src/lecture-02/users.ts
```

Порівняй `22` і `23`: для `0` різниця `||` vs `??`.

### D. Playwright

```powershell
npx playwright test
```

### E. Автоперевірка всіх прикладів лекції

```powershell
node src/lecture-02/verify.mjs
```
