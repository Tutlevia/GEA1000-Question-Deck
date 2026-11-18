import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { quiz6Questions } from './quiz6.js';
import { parseCsv, answerLabels, expectedFillAnswers, isTrueFalseQuestion, normalizeFillValue } from './questions.js';
import { blankNumbers } from './fillBlanks.js';
import { questionBlocks } from './questionContent.js';
import { explanationBlocks } from './explanations.js';
import { splitOptions } from './options.js';

const csv = readFileSync(new URL('../public/questions.csv', import.meta.url), 'utf8');
const deck = parseCsv(csv);
const answerKey = [['B', 'D'], ['A', 'B', 'C', 'D'], ['D'], ['A', 'B', 'D'], ['B'], [], ['B'], ['A', 'D']];

test('Quiz 6 adds exactly the last eight questions after the existing deck', () => {
  const originalIds = csv.trim().split(/\r?\n/).slice(1).map((line) => line.split(',')[0]);
  assert.deepEqual(deck.slice(0, 88).map((question) => question.id), originalIds);
  assert.deepEqual(deck.slice(88).map((question) => question.id), Array.from({ length: 8 }, (_, index) => `quiz-6-0${index + 1}`));
  assert.equal(deck.length, 96);
});

for (const [index, question] of quiz6Questions.entries()) {
  test(`${question.id}: source-backed content, correct choices and complete worked solution`, () => {
    assert.equal(question.source, 'Quiz 6');
    assert.equal(question.source_file, 'Quiz 6 solutions.pdf');
    assert.ok(question.source_pages.every((page) => page >= 1 && page <= 8));
    assert.equal(isTrueFalseQuestion(question), false);
    assert.deepEqual(answerLabels(question.answer), answerKey[index]);
    if (index === 5) {
      assert.equal(splitOptions(question.options).length, 0);
      assert.deepEqual(blankNumbers(question.question), [1, 2, 3]);
      assert.deepEqual(expectedFillAnswers(question.answer, 3), ['positive', 'reversed', 'observed']);
      assert.deepEqual([' Positive ', 'REVERSED', 'Observed.'].map(normalizeFillValue), ['positive', 'reversed', 'observed']);
    } else {
      assert.deepEqual(splitOptions(question.options).map((option) => option.label), ['A', 'B', 'C', 'D']);
      assert.deepEqual(blankNumbers(question.question), []);
    }
    assert.ok(questionBlocks(question).length > 0);
    assert.ok(explanationBlocks(question).length > 1);
    for (const block of [...questionBlocks(question), ...explanationBlocks(question)]) {
      if (block.text) assert.doesNotMatch(block.text, /\(cid:|�|𝑥|𝑠|\bQ[13]\b|\bH[01]\b/);
    }
  });
}

test('Quiz 6 Q3 preserves source table values and quartile subscripts', () => {
  const question = quiz6Questions[2];
  const table = questionBlocks(question).find((block) => block.type === 'table');
  assert.deepEqual(table.rows, [['X', '10', '12', '16', '24'], ['Y', '−5', '−6', '8', '12']]);
  assert.ok(explanationBlocks(question).some((block) => block.text?.includes('Q₃ − Q₁')));
});

test('Quiz 6 Q4 includes both source plots before the answer choices', () => {
  const figures = questionBlocks(quiz6Questions[3]).filter((block) => block.type === 'figure');
  assert.deepEqual(figures.map((figure) => figure.src), ['/figures/quiz-6-04-gdp.png', '/figures/quiz-6-04-log-gdp.png']);
  assert.ok(figures.every((figure) => figure.alt && figure.caption));
});

test('Quiz 6 Q6 preserves all subgroup cells and demonstrates the reversal', () => {
  const question = quiz6Questions[5];
  assert.deepEqual(questionBlocks(question).filter((block) => block.type === 'table').map((block) => block.rows), [
    [['Yes', '30', '20'], ['No', '45', '55']], [['Yes', '12', '60'], ['No', '5', '35']],
  ]);
  assert.ok((30 / 20) / (45 / 55) > 1);
  assert.ok((12 / 60) / (5 / 35) > 1);
  assert.ok(Math.abs((42 / 80) / (50 / 90) - 0.945) < 1e-12);
  assert.ok(explanationBlocks(question).some((block) => block.text?.includes('0.945 < 1')));
});

test('Quiz 6 Q8 retains square roots, sample-mean notation and the reported test', () => {
  const question = quiz6Questions[7];
  assert.ok(questionBlocks(question).some((block) => block.text === 'x̄ ± z* × (s / √n)'));
  assert.ok(splitOptions(question.options)[1].text.includes('x̄ ± t* × (s / √n)'));
  const working = explanationBlocks(question).map((block) => block.text || '').join(' ');
  assert.ok(working.includes('H₀: μ = 10 hours; H₁: μ < 10 hours'));
  assert.ok(working.includes('reported lower-tailed z-test'));
});
