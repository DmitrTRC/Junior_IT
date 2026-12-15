const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const lesson = path.resolve(__dirname, '../../playground/2026-12-13');
const html = fs.readFileSync(path.join(lesson, 'index.html'), 'utf8');
const core = html.match(/<script id="lesson-core">([\s\S]*?)<\/script>/)[1];
const traceLoop = vm.runInNewContext(core + '\ntraceLoop');

test('code shown in the debugger matches the five-line exercise', () => {
  const example = html.match(/<code id="example">([\s\S]*?)<\/code>/)[1];
  const lines = example.replaceAll('<span data-line=', '\n<span data-line=')
    .replace(/<[^>]+>/g, '').replaceAll('&gt;', '>').trim();
  assert.equal(lines, fs.readFileSync(path.join(lesson, 'missing.py'), 'utf8').trim());
});

for (const operator of ['>', '>=']) {
  test('pause before execution and keep both occurrences for ' + operator, () => {
    const frames = traceLoop([5, 8, 11, 8], operator);
    const stops = frames.filter(frame => frame.line === 3);
    assert.deepEqual(Array.from(stops, frame => frame.page), [5, 8, 11, 8]);
    const nextLines = Array.from(stops, stop => frames[frames.indexOf(stop) + 1].line);
    assert.deepEqual(nextLines, operator === '>' ? [2, 2, 4, 2] : [2, 4, 4, 4]);
    const beforePrint = frames.findIndex(frame => frame.line === 4);
    assert.equal(frames[beforePrint].output, '');
    assert.equal(frames[beforePrint + 1].output, operator === '>' ? '11' : '8');
    assert.equal(frames.at(-2).line, 5);
    assert.equal(frames.at(-1).line, null);
    assert.equal(frames.at(-1).output, operator === '>' ? '11\nГотово' : '8\n11\n8\nГотово');
  });

  test('no matches and an empty list have different stops for ' + operator, () => {
    const noMatches = traceLoop([3, 7], operator);
    const empty = traceLoop([], operator);
    assert.deepEqual(Array.from(noMatches, frame => frame.line), [1, 2, 3, 2, 3, 2, 5, null]);
    assert.deepEqual(Array.from(empty, frame => frame.line), [1, 2, 5, null]);
    assert.equal(empty.at(-1).page, undefined);
    assert.equal(noMatches.at(-1).output, 'Готово');
    assert.equal(empty.at(-1).output, 'Готово');
  });
}
