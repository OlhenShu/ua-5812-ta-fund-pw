import { spawnSync } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const dir = path.dirname(fileURLToPath(import.meta.url));

const expectFailTsc = new Set([
  '01-js-bug.ts',
  '09-fn-errors.ts',
  '10-return-type.ts',
  '12-find.ts',
  '16-obj-errors.ts',
  '19-union-err.ts',
  '21-narrowing-err.ts',
  '26-widening.ts',
]);

const expectRuntimeThrow = new Set(['06-any-unknown.ts', '25-as.ts']);

const runOk = [
  '02-erasure.ts',
  '03-variables.ts',
  '04-var.ts',
  '05-inference.ts',
  '07-unknown.ts',
  '08-functions.ts',
  '11-arrays.ts',
  '13-find-fixed.ts',
  '14-tuple.ts',
  '15-objects.ts',
  '17-nested.ts',
  '18-union.ts',
  '20-narrowing.ts',
  '22-or-vs-nullish.ts',
  '23-nullish.ts',
  '24-null.ts',
  'users.ts',
];

const expectedOutputs = {
  '22-or-vs-nullish.ts': ['retries: 1', 'retries: 3', 'retries: 3'],
  '23-nullish.ts': ['retries: 1', 'retries: 3', 'retries: 0'],
  'users.ts': [
    'olena.1@greencity.test [user] -> OK',
    'taras.2@greencity.test [user] -> OK',
    'al.3@greencity.test [user] -> OK',
    'admin.99@greencity.test [admin] -> OK',
    'no-at-sign [user] -> firstName is empty; email has no @; password is shorter than 8 characters',
  ],
};

function run(cmd, args) {
  return spawnSync(cmd, args, {
    cwd: path.resolve(dir, '..', '..'),
    encoding: 'utf8',
    shell: true,
  });
}

let failed = 0;

function check(name, ok, detail = '') {
  const mark = ok ? 'OK  ' : 'FAIL';
  console.log(`${mark} ${name}${detail ? ' — ' + detail : ''}`);
  if (!ok) failed += 1;
}

console.log('=== expect tsc errors ===');
for (const file of expectFailTsc) {
  const r = run('npx', [
    'tsc',
    '--noEmit',
    '--pretty',
    'false',
    '--ignoreConfig',
    '--strict',
    path.join('src/lecture-02', file),
  ]);
  check(file, r.status !== 0, r.status === 0 ? 'compiled but should fail' : 'error as expected');
}

console.log('\n=== expect runtime throw ===');
for (const file of expectRuntimeThrow) {
  const r = run('npx', ['tsx', path.join('src/lecture-02', file)]);
  check(file, r.status !== 0, r.status === 0 ? 'ran clean but should throw' : 'threw as expected');
}

console.log('\n=== expect successful runs ===');
for (const file of runOk) {
  const r = run('npx', ['tsx', path.join('src/lecture-02', file)]);
  if (r.status !== 0) {
    check(file, false, (r.stderr || r.stdout || '').split('\n')[0]);
    continue;
  }
  const want = expectedOutputs[file];
  if (want) {
    const out = (r.stdout || '').trim().split(/\r?\n/);
    const match = want.every((line, i) => out[i] === line);
    check(file, match, match ? 'output matches' : `got:\n${out.join('\n')}`);
  } else {
    check(file, true, 'ran');
  }
}

console.log(failed === 0 ? '\nAll lecture checks passed.' : `\n${failed} check(s) failed.`);
process.exit(failed === 0 ? 0 : 1);
