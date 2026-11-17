import assert from 'node:assert/strict';
import test from 'node:test';
import { splitOptions } from './options.js';
import { blankNumbers, prepareQuestionBlanks } from './fillBlanks.js';

test('Chapter 3 question 4 keeps group names inside its four choices', () => {
  const options = '(A) M is equal to the average score in group B. (B) M is higher than the average score in group A. (C) M is lower than the average score in group A. (D) There is insufficient information to deduce the relationship between M and the average score in group A or group B.';
  const choices = splitOptions(options);
  assert.deepEqual(choices.map((choice) => choice.label), ['A', 'B', 'C', 'D']);
  assert.equal(choices[0].text, 'M is equal to the average score in group B.');
  assert.equal(choices[1].text, 'M is higher than the average score in group A.');
  assert.ok(choices[3].text.endsWith('group A or group B.'));
  const prepared = prepareQuestionBlanks({ question: 'Compare Group A and Group B.', options, answer: '(B)' });
  assert.deepEqual(blankNumbers(prepared.question), []);
});

test('dotted choices preserve group references and short mathematical choices', () => {
  assert.deepEqual(splitOptions('A. Compare Group B. B. Compare Group A. C. Neither.'), [
    { label: 'A', text: 'Compare Group B.' },
    { label: 'B', text: 'Compare Group A.' },
    { label: 'C', text: 'Neither.' },
  ]);
  assert.deepEqual(splitOptions('A. 𝑘 B. 𝑘 C. 𝑛 D. Unable to calculate.').map((choice) => choice.label), ['A', 'B', 'C', 'D']);
});

test('parenthesized choices preserve other dotted names and True/False statements', () => {
  assert.deepEqual(splitOptions('(A) Company B. has more sales. (B) City A. has more people.'), [
    { label: 'A', text: 'Company B. has more sales.' },
    { label: 'B', text: 'City A. has more people.' },
  ]);
  assert.deepEqual(splitOptions('(A) Group B. improved [TRUE/FALSE] (B) Group A. declined [TRUE/FALSE]').map((choice) => choice.label), ['A', 'B']);
  assert.deepEqual(splitOptions('Compare Group B. Then explain.'), []);
  assert.deepEqual(splitOptions(''), []);
});
