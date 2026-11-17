import { splitOptions } from './options.js';

// Use one token format for detection, rendering, and directory previews.
export function blankPattern() {
  return /(?:_+\s*)?\(?BLANK\s*(?:pressure\s+)?(\d+)_*\)?/gi;
}

export function blankNumbers(question) {
  return [...new Set(
    [...question.matchAll(blankPattern())].map((match) => Number(match[1])),
  )].sort((a, b) => a - b);
}

export function prepareQuestionBlanks(record) {
  // Lettered subquestions with individual written answers are not MCQ choices.
  const writtenAnswers = [...record.answer.matchAll(/Question\s+([A-G]):\s*(.*?)(?=\s+Question\s+[A-G]:|$)/gi)];
  const subquestions = writtenAnswers.length ? splitOptions(record.options) : [];
  if (writtenAnswers.length && writtenAnswers.length === subquestions.length
    && writtenAnswers.every((match, index) => match[1].toUpperCase() === subquestions[index].label)) {
    return {
      ...record,
      question: `${record.question} ${subquestions.map((item, index) => `(${item.label}) ${item.text} (BLANK ${index + 1})`).join(' ')}`,
      options: '',
      answer: writtenAnswers.map((match) => match[2].trim()).join('; '),
    };
  }

  // Existing blanks, choices, and True/False statements already have controls.
  if (blankNumbers(record.question).length || record.options.trim()
    || /TRUE\s*(?:or|\/)\s*FALSE|(?:identify|determine) whether each statement/i.test(record.question)) {
    return record;
  }

  const question = record.question.replace(/\((\d+)\)/g, '(BLANK $1)');
  if (blankNumbers(question).length) return { ...record, question };
  if (!record.answer.trim()) return record;

  // Some PDF extracts omit the blank entirely. Keep an answer field available
  // for every answer part, without changing the supplied question or answer key.
  const count = record.answer.split(';').filter((part) => part.trim()).length;
  const blanks = Array.from({ length: count }, (_, index) => `(BLANK ${index + 1})`);
  return { ...record, question: `${record.question} ${count === 1 ? 'Answer' : 'Answers'}: ${blanks.join('; ')}.` };
}
