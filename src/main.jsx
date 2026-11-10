import { useEffect, useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
import './styles.css';

function parseCsvLine(line) {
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

function repairSplitQuestion(record) {
  const options = (record.options || '').trim();
  if (!/^A\.\s/.test(options)) return record;

  const firstOption = options.search(/\(A\)\s+/);
  if (firstOption <= 0) return record;

  const questionContinuation = options.slice(0, firstOption).trim();
  return {
    ...record,
    question: `${record.question.trim()} ${questionContinuation}`.trim(),
    options: options.slice(firstOption).trim(),
  };
}

function parseCsv(csv) {
  const lines = csv.split(/\r?\n/).filter(Boolean);
  const headers = parseCsvLine(lines[0]);
  return lines.slice(1).map((line) => {
    const values = parseCsvLine(line);
    return repairSplitQuestion(Object.fromEntries(headers.map((header, index) => [header, values[index] ?? ''])));
  });
}

function splitOptions(options) {
  if (!options) return [];
  const matches = [...options.matchAll(/(?<![A-Za-z0-9])((?:\([A-G]\))|(?:[A-G]\.))\s+/g)];
  return matches.map((match, index) => {
    const start = match.index;
    const end = index + 1 < matches.length ? matches[index + 1].index : options.length;
    return { label: match[1].replace('.', '').replace(/[()]/g, ''), text: options.slice(start + match[1].length, end).trim() };
  });
}

function isTrueFalseQuestion(question) {
  return Boolean(question && !blankNumbers(question.question).length && (
    /TRUE\s*(?:or|\/)\s*FALSE/i.test(question.question)
    || /identify whether each statement/i.test(question.question)
    || /determine whether each statement/i.test(question.question)
  ));
}

function trueFalseStatements(question) {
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

function trueFalseAnswers(question, count) {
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

function answerLabels(answer) {
  const parenthesized = [...answer.matchAll(/\(([A-G])\)/gi)].map((match) => match[1].toUpperCase());
  if (parenthesized.length) return [...new Set(parenthesized)];
  const plain = answer.trim().match(/^([A-G])(?:\.|$)/i);
  return plain ? [plain[1].toUpperCase()] : [];
}

const QUESTION_TABLES = {
  'chapter-1-03': {
    marker: 'Young Old Row total Female 700 700 1400 Male 400 200 600 Column total 1100 900 2000',
    headers: ['Gender', 'Young', 'Old', 'Row total'],
    rows: [['Female', '700', '700', '1400'], ['Male', '400', '200', '600'], ['Column total', '1100', '900', '2000']],
  },
  'chapter-2-17': {
    marker: 'Has migraine Does not have Total migraine Heavy screen users 60 80 140 Non-heavy users 40 120 160 Total 100 200 300',
    headers: ['Screen use', 'Has migraine', 'Does not have migraine', 'Total'],
    rows: [
      ['Heavy screen users', '60', '80', '140'],
      ['Non-heavy users', '40', '120', '160'],
      ['Total', '100', '200', '300'],
    ],
  },
  'chapter-2-01': {
    marker: 'Income level Low Middle High Total Male 23 30 29 82 Gender Female 26 28 20 74 Total 49 58 49 156',
    headers: ['Gender', 'Low', 'Middle', 'High', 'Total'],
    rows: [['Male', '23', '30', '29', '82'], ['Female', '26', '28', '20', '74'], ['Total', '49', '58', '49', '156']],
  },
  'chapter-2-02': {
    marker: 'Income Group Low Middle High HBP NBP HBP NBP HBP NBP Workaholic 25 75 23 87 26 134 Non-workaholic 25 80 18 72 9 51',
    headers: ['Workaholic status', 'Low · HBP', 'Low · NBP', 'Middle · HBP', 'Middle · NBP', 'High · HBP', 'High · NBP'],
    rows: [['Workaholic', '25', '75', '23', '87', '26', '134'], ['Non-workaholic', '25', '80', '18', '72', '9', '51']],
  },
  'chapter-2-03': {
    marker: 'Male Female In a sports club 20 20 Not in a sports club 30 80',
    headers: ['Sports club status', 'Male', 'Female'],
    rows: [['In a sports club', '20', '20'], ['Not in a sports club', '30', '80']],
  },
  'chapter-2-05': {
    marker: 'Heart Disease No Heart Disease Row Total Smoker 60 30 90 Not Smoker 90 90 180 Column Total 150 120 270',
    headers: ['Smoking status', 'Heart disease', 'No heart disease', 'Row total'],
    rows: [['Smoker', '60', '30', '90'], ['Not smoker', '90', '90', '180'], ['Column total', '150', '120', '270']],
  },
  'chapter-2-06': {
    marker: 'Low Middle High Row Total Male 10 30 15 55 Female 15 20 10 45 Column Total 25 50 25 100',
    headers: ['Gender', 'Low', 'Middle', 'High', 'Row total'],
    rows: [['Male', '10', '30', '15', '55'], ['Female', '15', '20', '10', '45'], ['Column total', '25', '50', '25', '100']],
  },
  'chapter-2-07': {
    marker: 'Males Females Read books Wear Do not wear Wear Do not wear Total weekly spectacles spectacles spectacles spectacles Yes 72 65 No 20 34 Total 239 480',
    headers: ['Read books weekly', 'Male · Wear', 'Male · Do not wear', 'Female · Wear', 'Female · Do not wear', 'Total'],
    rows: [['Yes', '72', '65', '—', '—', '—'], ['No', '—', '—', '20', '34', '—'], ['Total', '—', '—', '—', '—', '480']],
  },
  'chapter-2-09': {
    marker: 'Male Female Row Total A 30 90 B 140',
    headers: ['Department', 'Male', 'Female', 'Row total'],
    rows: [['A', '30', '—', '90'], ['B', '—', '140', '—']],
  },
  'chapter-2-14': {
    marker: 'Developed lung Does not develop lung Total Cancer cancer Smokers 120 880 1000 Non-Smokers 40 960 1000',
    headers: ['Smoking status', 'Developed lung cancer', 'Does not develop lung cancer', 'Total'],
    rows: [['Smokers', '120', '880', '1000'], ['Non-smokers', '40', '960', '1000']],
  },
  'chapter-2-15': [
    {
      marker: 'Small Kidney Stones Success Failure Total Treatment A 81 9 90 Treatment B 19 1 20',
      headers: ['Small kidney stones · Treatment', 'Success', 'Failure', 'Total'],
      rows: [['Treatment A', '81', '9', '90'], ['Treatment B', '19', '1', '20']],
    },
    {
      marker: 'Large Kidney Stones Success Failure Total Treatment A 1 9 10 Treatment B x 80 − x 80',
      headers: ['Large kidney stones · Treatment', 'Success', 'Failure', 'Total'],
      rows: [['Treatment A', '1', '9', '10'], ['Treatment B', 'x', '80 − x', '80']],
    },
  ],
  'chapter-2-19': {
    marker: 'Age Group Odds Ratio 50-54 1.69 55-59 1.76 60-64 1.9',
    headers: ['Age group', 'Odds ratio'],
    rows: [['50–54', '1.69'], ['55–59', '1.76'], ['60–64', '1.90']],
  },
  'chapter-2-20': [
    {
      marker: 'Mild flu cases Recovered Did not recover Treatment 40 10 Control 80 30',
      headers: ['Mild flu cases · Group', 'Recovered', 'Did not recover'],
      rows: [['Treatment', '40', '10'], ['Control', '80', '30']],
    },
    {
      marker: 'Severe flu cases Recovered Did not recover Treatment 5 45 Control 2 20',
      headers: ['Severe flu cases · Group', 'Recovered', 'Did not recover'],
      rows: [['Treatment', '5', '45'], ['Control', '2', '20']],
    },
  ],
  'chapter-3-02': {
    marker: '(cid:136) Mean: 37.4 (cid:136) Median: 35 (cid:136) Standard deviation: 17.22 (cid:136) Quartile 1: 23 (cid:136) Quartile 3: 43 (cid:136) Highest mark: 48 (cid:136) Lowest mark: 16 (cid:136) Range: 48 − 16 = 32',
    headers: ['Summary statistic', 'Value'],
    rows: [['Mean', '37.4'], ['Median', '35'], ['Standard deviation', '17.22'], ['Quartile 1', '23'], ['Quartile 3', '43'], ['Highest mark', '48'], ['Lowest mark', '16'], ['Range', '32']],
  },
  'chapter-3-08': {
    marker: 'Min Q Median Q Max 1 3 12.0 15.0 16.5 18.0 24.0',
    headers: ['Minimum', 'Q1', 'Median', 'Q3', 'Maximum'],
    rows: [['12.0', '15.0', '16.5', '18.0', '24.0']],
  },
  'quiz-5-06': {
    marker: 'Does not have diabetes Has diabetes Ate chilli every day 7950 50 Did not eat chilli every day 1950 50',
    headers: ['Chilli consumption', 'Does not have diabetes', 'Has diabetes'],
    rows: [['Ate chilli every day', '7950', '50'], ['Did not eat chilli every day', '1950', '50']],
  },
};

function paragraphize(text) {
  return text
    .replace(/\s+/g, ' ')
    .trim()
    .split(/(?<=[.!?])\s+(?=[A-Z])/)
    .map((paragraph) => paragraph.trim())
    .filter(Boolean);
}

function blankNumbers(question) {
  return [...new Set(
    [...question.matchAll(/_*(?:BLANK)\s*(?:pressure\s+)?(\d+)_*/gi)].map((match) => Number(match[1])),
  )].sort((a, b) => a - b);
}

function expectedFillAnswers(answer, count) {
  const labeled = [...answer.matchAll(/(?:BLANK|Blank)\s*(\d+)\s*[:=]\s*([^;]+)/gi)]
    .sort((a, b) => Number(a[1]) - Number(b[1]))
    .map((match) => match[2].trim());
  if (labeled.length) return labeled;
  return answer.split(';').map((value) => value.trim()).slice(0, count);
}

function normalizeFillValue(value) {
  return value.toLowerCase().replace(/[%,\s]/g, '').replace(/−/g, '-').replace(/[.]$/, '');
}

function renderInlineBlanks(text, values, onChange, checked, expected) {
  const tokenPattern = /(?:_+\s*)?\(?BLANK\s*(?:pressure\s+)?(\d+)_*\)?/gi;
  const parts = [];
  let cursor = 0;
  for (const match of text.matchAll(tokenPattern)) {
    parts.push(match.input.slice(cursor, match.index));
    const number = Number(match[1]);
    const value = values[number - 1] || '';
    const correct = checked && expected[number - 1] && normalizeFillValue(value) === normalizeFillValue(expected[number - 1]);
    parts.push(
      <input
        aria-label={`Answer for blank ${number}`}
        className={`fill-blank ${checked ? (correct ? 'correct' : 'wrong') : ''}`}
        key={`blank-${number}-${match.index}`}
        onChange={(event) => onChange(number, event.target.value)}
        placeholder={`Blank ${number}`}
        type="text"
        value={value}
      />,
    );
    cursor = match.index + match[0].length;
  }
  parts.push(text.slice(cursor));
  return parts;
}

function cleanQuestionPreview(text) {
  return text
    .replace(/(?:_+\s*)?\(?BLANK\s*(?:pressure\s+)?(\d+)_*\)?/gi, 'Blank $1')
    .replace(/\s+/g, ' ')
    .trim();
}

function cleanExplanation(text) {
  return text.replace(/^\s*[.!?]\s+/, '').trim();
}

function QuestionTable({ table }) {
  return (
    <div className="question-table-wrap">
      <table className="question-table">
        <thead><tr>{table.headers.map((header) => <th key={header}>{header}</th>)}</tr></thead>
        <tbody>{table.rows.map((row) => <tr key={row.join('-')}>{row.map((cell, index) => <td key={`${cell}-${index}`}>{cell}</td>)}</tr>)}</tbody>
      </table>
    </div>
  );
}

function renderQuestion(question, renderText = (text) => text) {
  const configuredTables = QUESTION_TABLES[question.id];
  if (!configuredTables) return paragraphize(question.question).map((paragraph, index) => <p key={`${paragraph}-${index}`}>{renderText(paragraph)}</p>);

  const tables = Array.isArray(configuredTables) ? configuredTables : [configuredTables];
  const blocks = [];
  let remaining = question.question;
  tables.forEach((table, tableIndex) => {
    const tableStart = remaining.indexOf(table.marker);
    if (tableStart < 0) return;
    paragraphize(remaining.slice(0, tableStart)).forEach((paragraph, index) => {
      blocks.push(<p key={`before-${tableIndex}-${index}`}>{renderText(paragraph)}</p>);
    });
    blocks.push(<QuestionTable key={`table-${tableIndex}`} table={table} />);
    remaining = remaining.slice(tableStart + table.marker.length);
  });
  paragraphize(remaining).forEach((paragraph, index) => {
    blocks.push(<p key={`after-${index}`}>{renderText(paragraph)}</p>);
  });
  return blocks.length ? blocks : paragraphize(question.question).map((paragraph, index) => <p key={`${paragraph}-${index}`}>{renderText(paragraph)}</p>);
}

function pickQuestion(list, currentId = '') {
  if (!list.length) return null;
  const choices = list.filter((question) => question.id !== currentId);
  return choices[Math.floor(Math.random() * choices.length)] || list[0];
}

function App() {
  const [questions, setQuestions] = useState([]);
  const [current, setCurrent] = useState(null);
  const [selected, setSelected] = useState([]);
  const [fillValues, setFillValues] = useState([]);
  const [trueFalseValues, setTrueFalseValues] = useState([]);
  const [checked, setChecked] = useState(false);
  const [directorySearch, setDirectorySearch] = useState('');
  const [source, setSource] = useState('All topics');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetch('/questions.csv')
      .then((response) => {
        if (!response.ok) throw new Error('Could not load the question deck.');
        return response.text();
      })
      .then((csv) => {
        const loaded = parseCsv(csv);
        setQuestions(loaded);
        setCurrent(pickQuestion(loaded));
      })
      .catch(() => setError('The question deck could not be loaded. Try refreshing the page.'))
      .finally(() => setLoading(false));
  }, []);

  const sources = useMemo(
    () => ['All topics', ...new Set(questions.map((question) => question.source))],
    [questions],
  );

  const filteredQuestions = useMemo(
    () => source === 'All topics' ? questions : questions.filter((question) => question.source === source),
    [questions, source],
  );

  useEffect(() => {
    if (current && !filteredQuestions.some((question) => question.id === current.id)) {
      setCurrent(pickQuestion(filteredQuestions));
      setSelected([]);
      setChecked(false);
    }
  }, [current, filteredQuestions]);

  const moveToQuestion = (question) => {
    setCurrent(question);
    setSelected([]);
    setChecked(false);
  };

  const nextRandomQuestion = () => {
    moveToQuestion(pickQuestion(filteredQuestions, current?.id));
  };

  const nextSequentialQuestion = () => {
    if (!filteredQuestions.length) return;
    const currentIndex = filteredQuestions.findIndex((question) => question.id === current?.id);
    const nextIndex = currentIndex < 0 ? 0 : (currentIndex + 1) % filteredQuestions.length;
    moveToQuestion(filteredQuestions[nextIndex]);
  };

  const currentBlankNumbers = current ? blankNumbers(current.question) : [];
  const isFillIn = currentBlankNumbers.length > 0;
  const trueFalseMode = current ? isTrueFalseQuestion(current) : false;
  const trueFalseItems = current && trueFalseMode ? trueFalseStatements(current) : [];
  const expectedTrueFalse = current && trueFalseMode ? trueFalseAnswers(current, trueFalseItems.length) : [];
  const expectedFill = current ? expectedFillAnswers(current.answer, currentBlankNumbers.length) : [];

  useEffect(() => {
    setSelected([]);
    setFillValues(current ? Array(blankNumbers(current.question).length).fill('') : []);
    setTrueFalseValues(current ? Array(isTrueFalseQuestion(current) ? trueFalseStatements(current).length : 0).fill('') : []);
    setChecked(false);
  }, [current?.id]);

  const handleSourceChange = (event) => {
    const nextSource = event.target.value;
    const nextList = nextSource === 'All topics'
      ? questions
      : questions.filter((question) => question.source === nextSource);
    setSource(nextSource);
    setCurrent(pickQuestion(nextList, current?.id));
    setSelected([]);
    setChecked(false);
  };

  const directoryQuestions = useMemo(() => {
    const search = directorySearch.trim().toLowerCase();
    if (!search) return questions;
    return questions.filter((question) => `${question.source} ${question.question_number} ${question.question}`.toLowerCase().includes(search));
  }, [directorySearch, questions]);

  const chooseQuestion = (question) => {
    setCurrent(question);
    setSource(question.source);
    setDirectorySearch('');
  };

  const options = current ? splitOptions(current.options) : [];
  const correctLabels = current ? answerLabels(current.answer) : [];
  const multiSelect = current ? /select all that apply/i.test(current.question) || correctLabels.length > 1 : false;
  const fillCorrect = checked && isFillIn && expectedFill.length === currentBlankNumbers.length
    && fillValues.every((value, index) => normalizeFillValue(value) === normalizeFillValue(expectedFill[index]));
  const trueFalseCorrect = checked && trueFalseMode && expectedTrueFalse.length === trueFalseValues.length
    && expectedTrueFalse.every((expected, index) => expected && trueFalseValues[index] === expected);
  const isCorrect = isFillIn
    ? fillCorrect
    : trueFalseMode
      ? trueFalseCorrect
      : checked && correctLabels.length > 0
        && selected.length === correctLabels.length
        && selected.every((label) => correctLabels.includes(label));

  const toggleOption = (label) => {
    setChecked(false);
    setSelected((previous) => {
      if (multiSelect) return previous.includes(label) ? previous.filter((item) => item !== label) : [...previous, label];
      return [label];
    });
  };

  const handleFillChange = (number, value) => {
    setChecked(false);
    setFillValues((previous) => {
      const next = [...previous];
      next[number - 1] = value;
      return next;
    });
  };

  const handleTrueFalseChange = (index, value) => {
    setChecked(false);
    setTrueFalseValues((previous) => {
      const next = [...previous];
      next[index] = value;
      return next;
    });
  };

  const hasAnswer = trueFalseMode
    ? trueFalseValues.every(Boolean)
    : options.length > 0
      ? selected.length > 0
      : isFillIn
        ? fillValues.every((value) => value.trim())
        : true;
  const renderText = (text) => isFillIn
    ? renderInlineBlanks(text, fillValues, handleFillChange, checked, expectedFill)
    : text;

  return (
    <div className="app-shell">
      <header className="topbar">
        <a className="brand" href="/" aria-label="GEA1000 Question Deck home">
          <span className="brand-mark">∑</span>
          <span>GEA1000 Question Deck</span>
        </a>
        <div className="topbar-note"><span className="pulse-dot" /> Practice mode</div>
      </header>

      <main className="content">
        <section className="intro-row">
          <div>
            <p className="eyebrow">QUESTION DECK · 88 QUESTIONS</p>
            <h1>GEA1000</h1>
            <p className="lede">A randomized set of statistics questions from Chapters 1–4 and Quiz 5. Choose a topic, make your call, and reveal the worked explanation when you are ready.</p>
          </div>
          <div className="topic-control">
            <label htmlFor="source-select">Question source</label>
            <select id="source-select" value={source} onChange={handleSourceChange}>
              {sources.map((item) => <option key={item}>{item}</option>)}
            </select>
            <span className="question-count">{filteredQuestions.length} available</span>
          </div>
        </section>

        {loading && <div className="status-card">Loading the question deck…</div>}
        {error && <div className="status-card error">{error}</div>}

        {current && !loading && (
          <section className="quiz-card" aria-live="polite">
            <div className="card-meta">
              <span className="source-pill">{current.source}</span>
              <span>Question {current.question_number}</span>
              <span className="meta-spacer" />
              <span>{checked ? 'Answer visible' : 'Answer hidden'}</span>
            </div>

            <div className="question-body">
              <div className="question-copy">{renderQuestion(current, renderText)}</div>
              {current.has_diagram === 'yes' && (
                <div className="diagram-note">This question references a source diagram. The extracted question text is shown here.</div>
              )}
              {trueFalseMode && (
                <div className="true-false-list" aria-label="True or false statements">
                  {trueFalseItems.map((statement, index) => {
                    const selectedValue = trueFalseValues[index];
                    const expectedValue = expectedTrueFalse[index];
                    return (
                      <div className="true-false-row" key={`${statement.label}-${statement.text}`}>
                        <div className="true-false-statement">
                          {statement.label && <span className="true-false-label">({statement.label})</span>}
                          <span>{statement.text}</span>
                        </div>
                        <div className="true-false-controls" aria-label={`Statement ${statement.label || index + 1}`}>
                          {['TRUE', 'FALSE'].map((value) => {
                            const selectedValueButton = selectedValue === value;
                            const optionIsCorrect = checked && expectedValue === value;
                            const optionIsWrong = checked && selectedValueButton && expectedValue !== value;
                            return (
                              <button
                                className={`tf-choice ${selectedValueButton ? 'selected' : ''} ${optionIsCorrect ? 'correct' : ''} ${optionIsWrong ? 'wrong' : ''}`}
                                key={value}
                                type="button"
                                aria-pressed={selectedValueButton}
                                onClick={() => handleTrueFalseChange(index, value)}
                              >
                                {value === 'TRUE' ? 'True' : 'False'}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
              {!trueFalseMode && options.length > 0 && (
                <div className="options" aria-label="Answer options">
                  {options.map((option) => {
                    const selectedOption = selected.includes(option.label);
                    const optionIsCorrect = checked && correctLabels.includes(option.label);
                    const optionIsWrong = checked && selectedOption && !optionIsCorrect;
                    return (
                      <button
                        className={`option ${selectedOption ? 'selected' : ''} ${optionIsCorrect ? 'correct' : ''} ${optionIsWrong ? 'wrong' : ''}`}
                        key={`${option.label}-${option.text}`}
                        type="button"
                        aria-pressed={selectedOption}
                        onClick={() => toggleOption(option.label)}
                      >
                        <span className="option-label">({option.label})</span>
                        <span className="option-text">{option.text}</span>
                        <span className="option-status" aria-hidden="true">{optionIsCorrect ? '✓' : optionIsWrong ? '×' : selectedOption ? '•' : ''}</span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {!checked ? (
              <div className="reveal-area">
                <div>
                  <strong>{options.length ? (multiSelect ? 'Select all answers you believe are correct.' : 'Choose the answer you believe is correct.') : isFillIn ? 'Fill in every blank before checking.' : trueFalseMode ? 'Choose True or False for each statement.' : 'Ready to see the answer key?'}</strong>
                  <span>{options.length || isFillIn || trueFalseMode ? 'Your response will be checked against the supplied answer key.' : 'The solution is placed at the bottom of the card.'}</span>
                </div>
                <button className="primary-button" disabled={!hasAnswer} onClick={() => setChecked(true)}>{options.length || isFillIn || trueFalseMode ? 'Check answer' : 'Reveal solution'} <span>↗</span></button>
              </div>
            ) : (
              <div className="solution-panel">
                <div className={`result-banner ${isCorrect ? 'is-correct' : 'needs-review'}`}>
                  <span className="checkmark" aria-hidden="true">{isCorrect ? '✓' : ''}</span>
                  <div><strong>{options.length || isFillIn || trueFalseMode ? (isCorrect ? 'Correct' : 'Not quite') : 'Answer key'}</strong><span>{options.length || isFillIn || trueFalseMode ? (isCorrect ? 'Your response matches the supplied answer.' : 'Compare your response with the answer key below.') : 'The supplied solution is below.'}</span></div>
                </div>
                <div className="answer-callout">
                  <span className="answer-label">Correct answer</span>
                  <strong>{current.answer}</strong>
                </div>
                <p>{cleanExplanation(current.explanation || 'No additional explanation was included in the source file.')}</p>
              </div>
            )}

            <div className="card-footer">
              <span>Question {current.question_number} of {filteredQuestions.length} in this view</span>
              <div className="card-footer-actions">
                <button className="text-button sequential-button" onClick={nextSequentialQuestion}>Next sequential <span>→</span></button>
                <button className="text-button random-button" onClick={nextRandomQuestion}>Random question <span>↻</span></button>
              </div>
            </div>
          </section>
        )}

        <section className="question-directory">
          <div className="directory-header">
            <div>
              <p className="eyebrow">QUESTION DIRECTORY</p>
              <h2>Pick any question</h2>
              <p>Jump directly to a question by source, number, or keyword.</p>
            </div>
            <label className="directory-search">
              <span>Search</span>
              <input value={directorySearch} onChange={(event) => setDirectorySearch(event.target.value)} placeholder="e.g. correlation, Quiz 5, 17" />
            </label>
          </div>
          <div className="directory-list">
            {directoryQuestions.map((question) => (
              <button className={`directory-item ${current?.id === question.id ? 'active' : ''}`} key={question.id} onClick={() => chooseQuestion(question)} type="button">
                <span className="directory-meta">{question.source} · {String(question.question_number).padStart(2, '0')}</span>
                <span className="directory-title">{cleanQuestionPreview(question.question)}</span>
                <span className="directory-arrow">→</span>
              </button>
            ))}
            {!directoryQuestions.length && <p className="directory-empty">No questions match that search.</p>}
          </div>
        </section>
      </main>

      <footer className="footer"><span>Built from the supplied solutions PDFs</span><span>Private practice deck · No scorekeeping</span></footer>
    </div>
  );
}

createRoot(document.getElementById('root')).render(<App />);
