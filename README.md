# topic-04 — TypeScript, частина 3: асинхронність

Гілка від спільного Playwright-каркаса (`topic-01`). Тут живуть асинхронні приклади з лекції в `playground/`: вони чекають через `Promise` і `async/await`, а дані беруть із `sectionCatalog` у `src/data/sections.ts`.

Сайт, на який спираються назви розділів: `https://www.greencity.cx.ua`.

Усі команди — з **кореня проєкту**. Запуск прикладів — через `npx tsx`, бо файли в `playground/` є модулями TypeScript з `await` на верхньому рівні.

## Що де лежить

```
src/data/site.ts          мова і BASE_URL
src/data/sections.ts      каталог розділів GreenCity
playground/               приклади з лекції, їх запускають через tsx
tests/example.spec.ts     згенерований приклад Playwright (TodoMVC)
playwright.config.ts      проєкт chromium
```

## Підготовка

```powershell
npm ci
npx playwright install
```

`npm ci` ставить TypeScript, `tsx` і Playwright. Браузер потрібен лише для тестів.

## npm-скрипти

| Команда | Що робить |
| --- | --- |
| `npm test` | Усі тести Playwright (`tests/`) |
| `npm run typecheck` | `tsc --noEmit` для `src`, `tests`, `playground` і конфіга |

`npm run typecheck` навмисно не бачить файли, які мають падати на компіляції: `playground/bugs.ts` і `playground/err-*.ts`.

## Приклади з лекції: асинхронність

Спільна імітація завантаження — `playground/fake-loader.ts`. `loadSection` через заданий час повертає англійську назву розділу, а для `profile` відхиляється з `Login required: profile`.

### Потік, колбеки, цикл подій

```powershell
npx tsx playground/blocking.ts
npx tsx playground/callbacks.ts
npx tsx playground/event-loop.ts
```

`blocking.ts` займає потік на ~1000 мс. Таймер на 100 мс спрацьовує лише після цього, тож обидва рядки показують `~1000 ms`, і спочатку друкується `busy wait done`.

`callbacks.ts` друкує `loading started` одразу, а потім `1: Eco news`, `2: Events`, `3: Places`.

`event-loop.ts`:

```
1: start
4: end
3: then
2: timeout
```

Спершу весь синхронний код, потім мікрозадача `then`, потім таймер, навіть з нульовою затримкою.

### Promise, ланцюжок і async/await

```powershell
npx tsx playground/promises.ts
npx tsx playground/chain.ts
npx tsx playground/chain-await.ts
npx tsx playground/async-order.ts
npx tsx playground/order.ts
npx tsx playground/await.ts
```

`promises.ts` одразу друкує `Promise { <pending> }`. Далі для `news` — `fulfilled: Eco news` і `news: done`, для `profile` — `rejected: Login required: profile` і `profile: done`.

`chain.ts` і `chain-await.ts` друкують одне й те саме: `step 1: ECO NEWS`, потім `step 2: Events`. Другий файл — той самий ланцюжок, записаний через `async/await`.

`async-order.ts`:

```
A: before call
B: openNews starts
C: after call Promise { <pending> }
D: page loaded
E: Eco news
```

`order.ts` викликає `step()` без `await`:

```
A: start
C: step starts
F: end
D: step continues
E: then
B: timeout
```

`await.ts` друкує `news: Eco news` і `profile: failed (Login required: profile)`.

### Помилки, паралельність, пропущений await

```powershell
npx tsx playground/unhandled.ts
npx tsx playground/return-await.ts
npx tsx playground/parallel.ts
npx tsx playground/timeout.ts
npx tsx playground/template.ts
npx tsx playground/floating.ts
npx tsx playground/foreach.ts
npx tsx playground/foreach-fixed.ts
npx tsx playground/wait-for.ts
npx tsx playground/upper.ts
```

`unhandled.ts` друкує `script finished`, а потім Node.js завершує процес з кодом 1: відхилення `Login required: profile` ніхто не обробив.

`return-await.ts` показує різницю всередині `try`. З `return await` виходить `with await: fallback`. Без `await` відхилення виходить із функції, і зовнішній `catch` друкує `without await: escaped -> Login required: profile`.

`parallel.ts` чекає два завантаження по 300 мс спочатку поспіль (`~600 ms`), потім разом через `Promise.all` (`~300 ms`). `Promise.all` з `profile` відхиляється приблизно за `~100 ms`. `Promise.allSettled` друкує і `fulfilled: Eco news`, і `rejected: Error: Login required: profile`.

`timeout.ts` встигає завантажити `news` (`Eco news`) і не встигає дочекатися `events` (`race: Timed out after 300 ms`).

`template.ts` компілюється і друкує `Loaded: [object Promise]`: шаблонний рядок приймає що завгодно.

`floating.ts` викликає `loadAll` без `await` і друкує `loaded: []`. Щоб побачити назви, на виклику потрібен `await`.

`foreach.ts` теж друкує порожній масив: `await` зупиняє лише колбек, а `forEach` на нього не чекає. `foreach-fixed.ts` робить те саме через `for...of` і через `Promise.all` з `map` і друкує `Eco news`, `Events`, `Places`, `About us`.

`wait-for.ts` чекає, доки прапорець стане істинним (`published after ~400 ms`), а умова, яка завжди повертає `false`, завершується рядком `timeout: Condition not met within 300 ms`.

`upper.ts` — заповнена вправа з лекції: `async`, результат `Promise<string>`, `await` перед `loadSection`, `catch` і цикл `for...of`. Друк: `ECO NEWS`, потім `unavailable`.

### Домашній стартер і очікувані помилки компілятора

`playground/bugs.ts` скопійовано з лекції без змін. У ньому три пропущені `await`:

- `return loadSection(...)` усередині `try` — відхилення оминає `catch`, компілятор це приймає
- `keys.forEach(async ...)` — `forEach` не чекає на колбек, компілятор це приймає
- `const lines = report(...)` і далі `lines.length` — тут компілятор зупиняється: у `Promise<string[]>` немає `length`

У лекції кожен короткий помилковий фрагмент називається `playground/err.ts`. Тут вони лежать окремими файлами:

| Файл | Помилка |
| --- | --- |
| `playground/err-async-return.ts` | `TS1064`: `async`-функція не може повертати `string` |
| `playground/err-method.ts` | `TS2339`: у `Promise<string>` немає `toUpperCase` |
| `playground/err-typed.ts` | `TS2322`: `Promise<string>` не присвоюється в `string` |
| `playground/err-condition.ts` | `TS2801`: `Promise` в `if` завжди істинний |
| `playground/err-forgotten-async.ts` | `TS1308`: `await` у функції без `async` |
| `playground/bugs.ts` | `TS2339`: `length` у `Promise<string[]>` |

Ці файли не запускають. Перевірка одного з них:

```powershell
npx tsc --noEmit --pretty false --ignoreConfig --strict --target esnext --module esnext --moduleResolution bundler --allowImportingTsExtensions playground/err-method.ts
```

Той самий набір прапорців підставляють перед іншим файлом зі списку.

## Тести

Згенерований тест TodoMVC:

```powershell
npm test
```

Один файл:

```powershell
npx playwright test tests/example.spec.ts --project=chromium
```

Після прогону звіт лежить у `playwright-report/`. Відкрити його:

```powershell
npx playwright show-report
```
