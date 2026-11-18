import { useEffect, useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { blankNumbers, blankPattern } from './fillBlanks.js';
import { splitOptions } from './options.js';
import { Explanation } from './Explanation.jsx';
import { ContentBlocks } from './ContentBlocks.jsx';
import { questionBlocks } from './questionContent.js';
import { parseCsv, isTrueFalseQuestion, trueFalseStatements, trueFalseAnswers, answerLabels, expectedFillAnswers, normalizeFillValue } from './questions.js';
import './styles.css';


function renderInlineBlanks(text, values, onChange, checked, expected) {
  const tokenPattern = blankPattern();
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
    .replace(blankPattern(), 'Blank $1')
    .replace(/\s+/g, ' ')
    .trim();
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
            <p className="eyebrow">QUESTION DECK · {loading ? 'LOADING…' : `${questions.length} QUESTIONS`}</p>
            <h1>GEA1000</h1>
            <p className="lede">A randomized set of statistics questions from Chapters 1–4 and Quizzes 5–6. Choose a topic, make your call, and reveal the worked explanation when you are ready.</p>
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
              <div className="question-copy"><ContentBlocks blocks={questionBlocks(current)} renderText={renderText} /></div>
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
                <Explanation question={current} />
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
              <input value={directorySearch} onChange={(event) => setDirectorySearch(event.target.value)} placeholder="e.g. correlation, Quiz 6, 17" />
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
