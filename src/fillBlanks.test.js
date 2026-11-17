import assert from 'node:assert/strict';
import test from 'node:test';
import { blankNumbers, blankPattern, prepareQuestionBlanks } from './fillBlanks.js';

const record = (question, answer = '37; 16', options = '') => ({ question, answer, options });

test('numbered percentage placeholders become two inline inputs', () => {
  const result = prepareQuestionBlanks(record('The marginal proportion is (1) %; the joint proportion is (2) %.'));
  assert.equal(result.question, 'The marginal proportion is (BLANK 1) %; the joint proportion is (BLANK 2) %.');
  assert.deepEqual(blankNumbers(result.question), [1, 2]);
  assert.equal([...result.question.matchAll(blankPattern())].length, 2);
});

test('questions without placeholders get one input per answer part', () => {
  for (const [question, answer, expected] of [
    ['The values of', '55.6%; 11.1%', [1, 2]],
    ['The table below shows the income level.', '54.5%', [1]],
    ['The total number of students is .', '300', [1]],
    ['For x = 5, the predicted average value of y is .', '6', [1]],
    ['What is the probability?', '0', [1]],
    ['What is the lower bound?', '2', [1]],
    ['The odds ratio [is greater than 1/ cannot be determined].', 'cannot be determined', [1]],
  ]) {
    const result = prepareQuestionBlanks(record(question, answer));
    assert.deepEqual(blankNumbers(result.question), expected);
    assert.ok(result.question.startsWith(question));
    assert.equal(result.answer, answer);
  }
});

test('existing blank formats remain intact and render with the same pattern', () => {
  const original = record('Increases by ___BLANK pressure 1__ and is __BLANK 2__; then ______ (BLANK 3).', '1; 2; 3');
  assert.equal(prepareQuestionBlanks(original), original);
  assert.deepEqual(blankNumbers(original.question), [1, 2, 3]);
  assert.equal([...original.question.matchAll(blankPattern())].length, 3);
});

test('multiple-choice and True/False questions keep their existing controls', () => {
  for (const original of [
    record('Which statement (1) or (2)?', '(A)', '(A) First (B) Second'),
    record('Determine whether each statement is TRUE or FALSE. (I) Example.', 'I: TRUE'),
    record('Identify whether each statement holds.', 'I: FALSE'),
    record('Is this TRUE/FALSE?', 'TRUE'),
  ]) assert.equal(prepareQuestionBlanks(original), original);
});

test('preparation is repeatable and does not invent a field without an answer', () => {
  const prepared = prepareQuestionBlanks(record('Calculate a value.', '10'));
  assert.equal(prepareQuestionBlanks(prepared), prepared);
  const unanswered = record('An incomplete question.', '');
  assert.equal(prepareQuestionBlanks(unanswered), unanswered);
});
