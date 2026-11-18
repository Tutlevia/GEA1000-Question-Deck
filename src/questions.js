import { blankNumbers, prepareQuestionBlanks } from './fillBlanks.js';
import { splitOptions } from './options.js';
import { answerRepairs } from './explanations.js';
import { repairQuestionContent } from './questionContent.js';
import { quiz6Questions } from './quiz6.js';

export function parseCsvLine(line) {
  const cells = [];
  let cell = '';
  let quoted = false;
  for (let i = 0; i < line.length; i += 1) {
    const char = line[i];
    if (char === '"' && line[i + 1] === '"' && quoted) {
      cell += '"';
      i += 1;
    } else if (char === '"') {
      quoted = !quoted;
    } else if (char === ',' && !quoted) {
      cells.push(cell);
      cell = '';
    } else {
      cell += char;
    }
  }
  cells.push(cell);
  return cells;
}

export function repairSplitQuestion(record) {
  const options = (record.options || '').trim();
  const firstOption = [...options.matchAll(/\(A\)\s+/g)]
    .find((match) => !/\bP\s*$/.test(`${record.question} ${options.slice(0, match.index)}`))?.index;
  if (firstOption == null || firstOption <= 0) return record;

  const questionContinuation = options.slice(0, firstOption).trim();
  return {
    ...record,
    question: `${record.question.trim()} ${questionContinuation}`.trim(),
    options: options.slice(firstOption).trim(),
  };
}

export function parseCsv(csv) {
  const lines = csv.split(/\r?\n/).filter(Boolean);
  const headers = parseCsvLine(lines[0]);
  const existing = lines.slice(1).map((line) => {
    const values = parseCsvLine(line);
    const record = Object.fromEntries(headers.map((header, index) => [header, values[index] ?? '']));
    if (answerRepairs[record.id]) record.answer = answerRepairs[record.id];
    return prepareQuestionBlanks(repairQuestionContent(repairSplitQuestion(record)));
  });
  return [...existing, ...quiz6Questions];
}

export function isTrueFalseQuestion(question) {
  return Boolean(question && !blankNumbers(question.question).length && (
    /TRUE\s*(?:or|\/)\s*FALSE/i.test(question.question)
    || /identify whether each statement/i.test(question.question)
    || /determine whether each statement/i.test(question.question)
  ));
}

export function trueFalseStatements(question) {
  const optionStatements = splitOptions(question.options).map((option) => ({
    ...option,
    text: option.text.replace(/\s*\[(?:TRUE\s*\/\s*FALSE|TRUE\s*[-/]\s*FALSE)\]\s*$/i, '').trim(),
  }));
  if (optionStatements.length) return optionStatements;

  const labeledStatements = [...question.question.matchAll(/\(([IVX]+)\)\s*(.*?)(?=\s+\([IVX]+\)|$)/g)]
    .map((match) => ({ label: match[1], text: match[2].trim() }));
  if (labeledStatements.length) return labeledStatements;

  const singleStatement = question.question.match(/TRUE\s*(?:or|\/)\s*FALSE:\s*(.*)$/i);
  return singleStatement ? [{ label: '', text: singleStatement[1].trim() }] : [];
}

export function trueFalseAnswers(question, count) {
  const values = Array(count).fill('');
  const setValue = (label, value) => {
    const index = question.options
      ? trueFalseStatements(question).findIndex((statement) => statement.label.toUpperCase() === label.toUpperCase())
      : ['I', 'II', 'III', 'IV'].indexOf(label.toUpperCase());
    if (index >= 0 && index < values.length) values[index] = value.toUpperCase();
  };

  for (const match of question.answer.matchAll(/\(?([A-Z]|I{1,3}|IV)\)?\s*[:.)-]\s*(TRUE|FALSE)/gi)) {
    setValue(match[1], match[2]);
  }
    for (const match of question.answer.matchAll(/((?:\(?[A-D]\)?\s*(?:,\s*|\band\s+)){1,3}\(?[A-D]\)?)\s+(?:are|is)\s+(TRUE|FALSE)/gi)) {
      [...match[1].matchAll(/\(?([A-D])\)?(?=\s*(?:,|\band\b|$))/gi)]
        .forEach((labelMatch) => setValue(labelMatch[1], match[2]));
  }
    for (const match of question.answer.matchAll(/\(?([A-D])\)?\s+(?:are|is)\s+(TRUE|FALSE)/gi)) {
      setValue(match[1], match[2]);
    }
  for (const match of question.explanation.matchAll(/Statement\s+(\d+)\s*:\s*(TRUE|FALSE)/gi)) {
    const index = Number(match[1]) - 1;
    if (index >= 0 && index < values.length) values[index] = match[2].toUpperCase();
  }
  if (values.length === 1 && !values[0] && /^(TRUE|FALSE)$/i.test(question.answer.trim())) values[0] = question.answer.trim().toUpperCase();
  return values;
}

export function answerLabels(answer) {
  const parenthesized = [...answer.matchAll(/\(([A-G])\)/gi)].map((match) => match[1].toUpperCase());
  if (parenthesized.length) return [...new Set(parenthesized)];
  const plain = answer.trim().match(/^([A-G])(?:\.|$)/i);
  return plain ? [plain[1].toUpperCase()] : [];
}

export function expectedFillAnswers(answer, count) {
  const labeled = [...answer.matchAll(/(?:BLANK|Blank)\s*(\d+)\s*[:=]\s*([^;]+)/gi)]
    .sort((a, b) => Number(a[1]) - Number(b[1]))
    .map((match) => match[2].trim());
  if (labeled.length) return labeled;
  return answer.split(';').map((value) => value.trim()).slice(0, count);
}

export function normalizeFillValue(value) {
  return value.toLowerCase().replace(/[%,\s]/g, '').replace(/−/g, '-').replace(/[.]$/, '');
}
