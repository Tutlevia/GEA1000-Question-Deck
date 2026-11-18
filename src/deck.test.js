import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { parseCsv, isTrueFalseQuestion, trueFalseStatements, trueFalseAnswers, expectedFillAnswers, answerLabels } from './questions.js';
import { blankNumbers } from './fillBlanks.js';
import { splitOptions } from './options.js';

const deck = parseCsv(readFileSync(new URL('../public/questions.csv', import.meta.url), 'utf8'));
// These counts are intentional in the supplied chapter solutions.
const mcqExceptions = {
  'chapter-1-05': 3, 'chapter-2-11': 3, 'chapter-2-12': 3,
  'chapter-3-16': 3, 'chapter-4-11': 3,
  'chapter-4-05': 5, 'chapter-4-19': 7,
};
const openEnded = {
  'chapter-2-01': 2, 'chapter-2-02': 2, 'chapter-2-05': 2,
  'chapter-2-06': 1, 'chapter-2-09': 1, 'chapter-2-13': 3,
  'chapter-2-14': 2, 'chapter-2-16': 2, 'chapter-2-19': 1,
  'chapter-3-15': 1, 'chapter-4-10': 1, 'chapter-4-14': 1,
  'quiz-5-03': 2, 'quiz-5-06': 2, 'quiz-5-07': 4, 'quiz-5-08': 4,
  'quiz-6-06': 3,
};
const trueFalse = {
  'chapter-2-15': 1, 'chapter-3-05': 3, 'chapter-3-19': 4,
  'chapter-3-20': 3, 'chapter-4-15': 3,
};

test('the audit covers all 96 unique questions', () => {
  assert.equal(deck.length, 96);
  assert.equal(new Set(deck.map((question) => question.id)).size, 96);
});

for (const question of deck) {
  test(`${question.id}: complete answer controls`, () => {
    const options = splitOptions(question.options);
    const blanks = blankNumbers(question.question);
    if (openEnded[question.id]) {
      const count = openEnded[question.id];
      assert.equal(options.length, 0);
      assert.equal(isTrueFalseQuestion(question), false);
      assert.deepEqual(blanks, Array.from({ length: count }, (_, index) => index + 1));
      assert.equal(expectedFillAnswers(question.answer, count).length, count);
      assert.ok(expectedFillAnswers(question.answer, count).every(Boolean));
    } else if (trueFalse[question.id]) {
      assert.ok(isTrueFalseQuestion(question));
      const statements = trueFalseStatements(question);
      assert.equal(statements.length, trueFalse[question.id]);
      assert.ok(trueFalseAnswers(question, statements.length).every((value) => /^(TRUE|FALSE)$/.test(value)));
      assert.equal(blanks.length, 0);
    } else {
      assert.equal(isTrueFalseQuestion(question), false);
      const count = mcqExceptions[question.id] || 4;
      assert.equal(options.length, count);
      assert.deepEqual(options.map((option) => option.label), 'ABCDEFG'.slice(0, count).split(''));
      assert.ok(options.every((option) => option.text.trim()));
      assert.equal(blanks.length, 0);
      const correct = answerLabels(question.answer);
      assert.ok(correct.length > 0);
      assert.ok(correct.every((label) => options.some((option) => option.label === label)));
    }
  });
}

test('probability notation stays in the question or option text', () => {
  for (const id of ['chapter-4-01', 'chapter-4-04', 'chapter-4-07']) {
    const question = deck.find((item) => item.id === id);
    assert.ok(question.question.includes('P (A)'));
    assert.ok(question.question.includes('Which of the'));
    assert.ok(!question.question.trim().endsWith('P'));
    assert.equal(splitOptions(question.options).length, 4);
  }
  const options = splitOptions(deck.find((item) => item.id === 'chapter-4-08').options);
  assert.ok(options[2].text.includes('P(E) + P(F) > 1'));
});

test('lettered written subquestions have three distinct answer fields', () => {
  const question = deck.find((item) => item.id === 'chapter-2-13');
  assert.equal(question.options, '');
  assert.equal(question.answer, 'negative; positive; it is a confounder');
  for (const label of ['A', 'B', 'C']) assert.ok(question.question.includes(`(${label})`));
});
