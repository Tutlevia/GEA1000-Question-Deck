import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { parseCsv, expectedFillAnswers, trueFalseAnswers } from './questions.js';
import { answerRepairs, explanationBlocks, explanationRepairs } from './explanations.js';

const deck = parseCsv(readFileSync(new URL('../public/questions.csv', import.meta.url), 'utf8'));
const byId = (id) => deck.find((question) => question.id === id);

for (const question of deck) {
  test(`${question.id}: readable explanation blocks`, () => {
    const blocks = explanationBlocks(question);
    assert.ok(blocks.length > 0);
    for (const block of blocks) {
      assert.ok(['paragraph', 'equation', 'table'].includes(block.type));
      if (block.type === 'table') {
        assert.ok(block.headers.length > 0 && block.rows.length > 0);
        assert.ok(block.rows.every((row) => row.length === block.headers.length));
      } else {
        assert.ok(block.text.trim());
        assert.doesNotMatch(block.text, /\(cid:\d+\)|�|𝑠|𝑘|𝑛|\bth th\b|=\s*<\s*=/);
        assert.doesNotMatch(block.text, /\bQ\s*=.*?,\s*1\s*3\b|\}\s*1\s*2\s*n\b/);
      }
    }
  });
}

test('every explicit content repair belongs to a real question', () => {
  for (const id of [...Object.keys(explanationRepairs), ...Object.keys(answerRepairs)]) assert.ok(byId(id), id);
});

test('the reported mid-range explanation has real tables and complete equations', () => {
  const blocks = explanationBlocks(byId('chapter-3-05'));
  assert.equal(blocks.filter((block) => block.type === 'table').length, 2);
  assert.equal(blocks.filter((block) => block.type === 'equation').length, 4);
  assert.ok(blocks.some((block) => block.text?.includes('(Q₁ + Q₃) / 2')));
  assert.deepEqual(trueFalseAnswers(byId('chapter-3-05'), 3), ['FALSE', 'TRUE', 'TRUE']);
});

test('recovered numeric answer keys contain values rather than explanatory working', () => {
  for (const [id, expected] of [
    ['chapter-2-01', ['37.18', '16.67']],
    ['chapter-2-02', ['25', '24']],
    ['chapter-4-10', ['0.54']],
    ['chapter-4-14', ['2.39']],
  ]) assert.deepEqual(expectedFillAnswers(byId(id).answer, expected.length), expected);
  assert.equal(byId('chapter-2-18').answer, '(B) and (D)');
});

test('intact explanations preserve their wording when split into paragraphs', () => {
  for (const question of deck.filter((question) => !explanationRepairs[question.id] && !question.solutionBlocks)) {
    const combined = explanationBlocks(question).map((block) => block.text).join(' ');
    const expected = question.explanation.replace(/^\s*[.!?]\s+/, '').replace(/Non-\s+response/g, 'Non-response').replace(/\s+/g, ' ').trim();
    assert.equal(combined, expected);
    if (expected.length > 450) assert.ok(explanationBlocks(question).length > 1);
  }
});

test('missing explanations have a readable fallback', () => {
  assert.equal(explanationBlocks({ id: 'unknown' })[0].text, 'No additional explanation was included in the source file.');
});
