import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import test from 'node:test';
import { parseCsv, trueFalseStatements, trueFalseAnswers } from './questions.js';
import { questionBlocks, questionFigures, questionRepairs } from './questionContent.js';
import { blankNumbers } from './fillBlanks.js';
import { splitOptions } from './options.js';

const deck = parseCsv(readFileSync(new URL('../public/questions.csv', import.meta.url), 'utf8'));
const byId = (id) => deck.find((question) => question.id === id);
const blockText = (blocks) => blocks.flatMap((block) => block.type === 'table'
  ? [...block.headers, ...block.rows.flat(), block.note || '']
  : block.text || '').join(' ');

for (const question of deck) {
  test(`${question.id}: complete question text, formulas and figures`, () => {
    const blocks = questionBlocks(question);
    assert.ok(blocks.length > 0);
    const visible = `${blockText(blocks)} ${question.options}`;
    assert.doesNotMatch(visible, /\(cid:\d+\)|�|𝑁|𝑘|𝑛|𝑠|\bH\s*:\s*µ|\}\s*1\s*2\s*n\b|\b(?:rd th|th th)\b/);
    assert.doesNotMatch(visible, /\bx\s*,\s*x\s*,\s*\.\s*\.\s*\.|\bQ\s*\+\s*Q\b/);
    assert.deepEqual(blankNumbers(blockText(blocks)), blankNumbers(question.question));
    for (const formula of question.equations || []) {
      assert.ok(blocks.some((block) => block.type === 'equation' && block.text === formula), formula);
    }
    for (const block of blocks) {
      if (block.type === 'table') {
        assert.ok(block.rows.every((row) => row.length === block.headers.length));
      } else if (block.type === 'figure') {
        assert.ok(block.alt && block.caption);
        const file = new URL(`../public${block.src}`, import.meta.url);
        assert.ok(existsSync(file));
        const image = readFileSync(file);
        assert.equal(image.toString('hex', 0, 8), '89504e470d0a1a0a');
        assert.ok(image.readUInt32BE(16) > 250 && image.readUInt32BE(20) > 200);
      } else assert.ok(block.text.trim());
    }
    if (question.has_diagram === 'yes') assert.ok(blocks.some((block) => block.type === 'figure'));
  });
}

test('Chapter 3 Q5 keeps definitions separate from the three True/False statements', () => {
  const question = byId('chapter-3-05');
  assert.deepEqual(questionBlocks(question).filter((block) => block.type === 'equation').map((block) => block.text), [
    'Mid-range = [min{x₁, x₂, …, xₙ} + max{x₁, x₂, …, xₙ}] / 2', 'Mid-hinge = (Q₁ + Q₃) / 2',
  ]);
  assert.equal(trueFalseStatements(question).length, 3);
  assert.deepEqual(trueFalseAnswers(question, 3), ['FALSE', 'TRUE', 'TRUE']);
  assert.ok(trueFalseStatements(question)[1].text.includes('max{x₁, x₂, …, xₙ}'));
  assert.deepEqual(blankNumbers(question.question), []);
});

test('missing written instructions are restored before creating answer controls', () => {
  assert.ok(byId('chapter-2-05').question.includes('p(Heart Disease) and p(Smoker and No Heart Disease)'));
  assert.deepEqual(blankNumbers(byId('chapter-2-05').question), [1, 2]);
  assert.ok(byId('chapter-2-06').question.includes('middle-income earners among males'));
  assert.deepEqual(blankNumbers(byId('chapter-2-06').question), [1]);
  assert.ok(byId('chapter-3-15').question.includes('x̄ = 4; ȳ = 5; sₓ = 1; sᵧ = 2'));
});

test('sampling question retains all three distinct fractions in its options', () => {
  assert.deepEqual(splitOptions(byId('quiz-5-02').options).map((option) => option.text), ['n / k', '1 / k', '1 / n', 'Unable to calculate.']);
});

test('reading-habits table keeps values in the correct gender/spectacles columns', () => {
  const table = questionBlocks(byId('chapter-2-07')).find((block) => block.type === 'table');
  assert.deepEqual(table.rows[1], ['No', '—', '20', '34', '—', '—']);
  assert.ok(table.note.includes('female columns together contain 239'));
});

test('source figures cover missing graphics as well as original diagram flags', () => {
  assert.equal(Object.values(questionFigures).flat().length, 14);
  for (const id of ['chapter-2-10', 'chapter-2-13', 'chapter-3-14', 'quiz-5-05']) {
    assert.ok(questionBlocks(byId(id)).some((block) => block.type === 'figure'));
  }
  for (const id of Object.keys(questionRepairs)) assert.ok(byId(id));
});
