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
    rows: [['Yes', '72', '65', '—', '—', '—'], ['No', '—', '20', '34', '—', '—'], ['Total', '—', '—', '—', '—', '480']],
    note: 'The two female columns together contain 239 people. A dash denotes a missing value, not zero.',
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
    headers: ['Minimum', 'Q₁', 'Median', 'Q₃', 'Maximum'],
    rows: [['12.0', '15.0', '16.5', '18.0', '24.0']],
  },
  'quiz-5-06': {
    marker: 'Does not have diabetes Has diabetes Ate chilli every day 7950 50 Did not eat chilli every day 1950 50',
    headers: ['Chilli consumption', 'Does not have diabetes', 'Has diabetes'],
    rows: [['Ate chilli every day', '7950', '50'], ['Did not eat chilli every day', '1950', '50']],
  },
  'chapter-4-19': {
    marker: 'Toss First Second Third Outcome Blue Blue Red',
    headers: ['Toss', 'First', 'Second', 'Third'],
    rows: [['Outcome', 'Blue', 'Blue', 'Red']],
  },
};

// Repairs preserve the source questions, including intentionally false choices.
// Mathematical definitions are explicit data, never inferred from OCR fragments.
export const questionRepairs = {
  'chapter-1-09': { replacements: [['because .', 'because:']] },
  'chapter-1-10': { replacements: [['because .', 'because:']] },
  'chapter-1-14': {
    question: 'A researcher wishes to study procrastination and social anxiety levels amongst students majoring in architecture in University X. He wants a sample of 100 out of the 1000 architecture students. He takes a name list of all of them and rolls a fair six-sided die, which lands on 3.\n\nHe selects the 3rd student and every 10th student afterwards: the 3rd, 13th, 23rd, and so on, until he has 100 students.\n\nWhat kind of sampling method did the researcher employ?',
  },
  'chapter-2-05': {
    replacements: [['The values of', 'The values of p(Heart Disease) and p(Smoker and No Heart Disease) are (BLANK 1) % and (BLANK 2) %, respectively. Give your answers as percentages correct to one decimal place.']],
  },
  'chapter-2-06': {
    append: 'The proportion of middle-income earners among males is (BLANK 1) %. Give your answer as a percentage correct to one decimal place.',
  },
  'chapter-2-09': { replacements: [['both departments is .', 'both departments is (BLANK 1).']] },
  'chapter-3-03': {
    question: 'Let x₁, x₂, …, xₙ be the values of a numerical variable x in a sample dataset. Let x̄ denote the sample mean.\n\nWhich of the following statements about the variance are definitely true? Select all that apply.',
    options: '(A) If the variance of x is zero, then xᵢ = x̄ for every i from 1 to n. (B) If every value of x is multiplied by 2, then the variance is also multiplied by 2. (C) If the variance of x is 5, then its standard deviation is 25. (D) If the mean of x is zero, then x₁² + x₂² + ⋯ + xₙ² = n − 1.',
  },
  'chapter-3-05': {
    question: 'For a numerical variable x with values x₁, x₂, …, xₙ, define the mid-range and mid-hinge as follows.\n\nMid-range = [min{x₁, x₂, …, xₙ} + max{x₁, x₂, …, xₙ}] / 2\n\nMid-hinge = (Q₁ + Q₃) / 2\n\nHere min and max denote the minimum and maximum, Q₁ and Q₃ denote the first and third quartiles, and n is the number of data points.\n\nBased on these definitions, identify whether each statement below is TRUE or FALSE.',
    equations: ['Mid-range = [min{x₁, x₂, …, xₙ} + max{x₁, x₂, …, xₙ}] / 2', 'Mid-hinge = (Q₁ + Q₃) / 2'],
    options: '(A) The mid-range is always greater than the mid-hinge. (B) If mid-range = max{x₁, x₂, …, xₙ}, then both the mid-range and mid-hinge must have the same value. (C) Both the mid-hinge and mid-range can take negative values.',
  },
  'chapter-3-11': { has_diagram: 'no' },
  'chapter-3-15': {
    question: 'A set of bivariate data has the following properties.\n\nn = 20; x̄ = 4; ȳ = 5; sₓ = 1; sᵧ = 2; r = 0.5; 0 ≤ x ≤ 10\n\nFor x = 5, the predicted average value of y is (BLANK 1).',
    equations: ['n = 20; x̄ = 4; ȳ = 5; sₓ = 1; sᵧ = 2; r = 0.5; 0 ≤ x ≤ 10'],
  },
  'chapter-3-16': {
    question: 'Dash investigates the correlation between time spent playing computer games (in hours) and students’ scores (out of 100). After slicing the data by gender, the regression lines are:\n\nMale students: score = −1.5 × hours spent gaming + 85\n\nFemale students: score = −1.3 × hours spent gaming + 87.5\n\nSimpson’s paradox is observed when the two subgroups are combined. Which of the following are possible ranges of r, the correlation coefficient between gaming time and score when the subgroups are combined?',
    equations: ['Male students: score = −1.5 × hours spent gaming + 85', 'Female students: score = −1.3 × hours spent gaming + 87.5'],
  },
  'chapter-3-19': {
    question: 'Consider two sets of 10 bivariate data points.\n\nS = {(x₁, y₁), (x₂, y₂), …, (x₁₀, y₁₀)}\n\nT = {(w₁, z₁), (w₂, z₂), …, (w₁₀, z₁₀)}\n\nFor every i from 1 to 10, wᵢ = c xᵢ and zᵢ = yᵢ + k, where c and k are constants.\n\nDetermine whether each statement below is TRUE or FALSE.',
    equations: ['S = {(x₁, y₁), (x₂, y₂), …, (x₁₀, y₁₀)}', 'T = {(w₁, z₁), (w₂, z₂), …, (w₁₀, z₁₀)}'],
  },
  'chapter-3-20': {
    options: '(A) For any dataset with Q₁ = 20 and Q₃ = 30, the median must be 25. (B) The median of any dataset always remains unchanged after removing an outlier. (C) If two datasets have the same linear regression line, then they must have the same correlation coefficient.',
  },
  'chapter-4-04': {
    question: 'Tom selects a child at random from a population of children. Let A be the event that a child younger than 3 is selected, and B the event that a child younger than 5 is selected. It is known that P (A) > 0.\n\nWhich of the following must be true?\n\n(I) P (A or B) < P (A) + P (B).\n\n(II) P (A) ≤ P (B).',
  },
  'chapter-4-05': { replacements: [['The sensitivity of the test is .', 'Which of the following is the sensitivity of the test?']] },
  'chapter-4-19': {
    question: 'Tim purchases a four-sided die with three red sides and one blue side. The seller says it is fair, but Tim suspects P(Blue face) > 1 / 4. He writes the hypotheses below.\n\nH₀: P(Blue face) = 1 / 4\n\nH₁: P(Blue face) > 1 / 4\n\nHe makes three independent tosses, with the following observed outcomes.\n\nToss First Second Third Outcome Blue Blue Red\n\nDenote this outcome by BBR, where B means Blue and R means Red. Which outcomes below are at least as extreme as the observed outcome when calculating the p-value? Select all that apply.',
    equations: ['H₀: P(Blue face) = 1 / 4', 'H₁: P(Blue face) > 1 / 4'],
  },
  'chapter-4-20': {
    options: '(A) H₀: μ = 38; H₁: μ > 38. If the p-value is less than 0.05, we have sufficient evidence to reject H₀ in favour of H₁. (B) H₀: μ = 38; H₁: μ > 38. If the p-value is at least 0.05, we do not have sufficient evidence to reject H₀ in favour of H₁, and we can conclude that the average commute time in City A is 38 minutes. (C) H₀: μ = 35; H₁: μ > 35. If the p-value is less than 0.05, we have sufficient evidence to reject H₀ in favour of H₁. (D) H₀: μ = 35; H₁: μ > 35. If the p-value is at least 0.05, we do not have sufficient evidence to reject H₀ in favour of H₁, and we can conclude that the average commute time in City A is 35 minutes.',
  },
  'quiz-5-02': {
    question: 'In a systematic random sampling plan, the sampling frame contains N individuals and the desired sample size is n, where n > 1. A whole-number selection interval k is used.\n\nk = N / n, with n ≠ k\n\nThe starting point r is randomly chosen from 1 to k. What is the probability of any specific unit in the sampling frame being selected into the sample?',
    equations: ['k = N / n, with n ≠ k'],
    options: '(A) n / k (B) 1 / k (C) 1 / n (D) Unable to calculate.',
  },
  'quiz-5-03': {
    question: 'A student conducts an experiment to investigate the relationship between pressure (in torr) and volume (in cubic inches). The first scatter plot shows pressure against volume.\n\nTo obtain a more linear relationship, the student plots reciprocal pressure, 1 / pressure, against volume instead, as shown in the second plot. The fitted equation is:\n\n1 / pressure = 0.0007 × volume − 0.00002\n\nFor every 1 in³ increase in volume, the predicted value of reciprocal pressure increases by (BLANK 1) torr⁻¹ (1 significant figure).\n\nUsing this model, when volume is 30 in³, predicted pressure is (BLANK 2) torr (1 decimal place).',
    equations: ['1 / pressure = 0.0007 × volume − 0.00002'],
  },
  'quiz-5-07': {
    question: 'Two researchers estimate the population mean height of soldiers using separate simple random samples.\n\nResearcher A: sample size nₐ = 100; sample standard deviation sₐ = 40\n\nResearcher B: sample size nᵦ = 400; sample standard deviation sᵦ = 40\n\nFor A, the standard error of the sample mean is (BLANK 1). For B, it is (BLANK 2).\n\nB has a larger sample size than A by a factor of (BLANK 3). However, the standard error for B is smaller than that for A by a factor of (BLANK 4).',
    equations: ['Researcher A: sample size nₐ = 100; sample standard deviation sₐ = 40', 'Researcher B: sample size nᵦ = 400; sample standard deviation sᵦ = 40'],
  },
};

const figure = (name, alt, caption) => ({ type: 'figure', src: `/figures/${name}.png`, alt, caption });
export const questionFigures = {
  'chapter-2-10': [figure('chapter-2-10', 'Bar chart comparing weekly working hours and six work categories for Singapore teachers and the OECD average.', 'Teachers’ weekly working hours: Singapore and OECD averages')],
  'chapter-2-13': [figure('chapter-2-13', 'Survey infographic: burnout is reported by 41% of happy workers and 66% of unhappy workers; dread by 34% of happy workers and 72% of unhappy workers.', 'Workplace happiness survey')],
  'chapter-3-06': [figure('chapter-3-06', 'Scatter plot with the Y = X line and dotted lines marking the means of X and Y.', 'Scatter plot and mean reference lines')],
  'chapter-3-07': [figure('chapter-3-07', 'Boxplot of class A final marks, from about 3 to 20, with median 10 and no marked outliers.', 'Class A final examination marks')],
  'chapter-3-10': [figure('chapter-3-10', 'Histogram and boxplot for 90 observations, including the marked values 2.73 and 4.32.', 'Histogram and boxplot of x')],
  'chapter-3-13': [figure('chapter-3-13', 'Scatter plot of height in centimetres against shoulder girth in centimetres.', 'Height and shoulder girth')],
  'chapter-3-14': [figure('chapter-3-14', 'Scatter plots A and B, each with an indicated outlier to remove.', 'Plots A and B with indicated outliers')],
  'quiz-5-03': [figure('quiz-5-03-pressure', 'Scatter plot of pressure in torr against volume in cubic inches.', 'Plot 1: Pressure against volume'), figure('quiz-5-03-reciprocal', 'Scatter plot of reciprocal pressure against volume, with a fitted straight line.', 'Plot 2: Reciprocal pressure against volume')],
  'quiz-5-04': [figure('quiz-5-04-combined', 'Scatter plot of penguin bill length and depth with a combined regression line.', 'All penguins combined'), figure('quiz-5-04-species', 'Scatter plot with Adelie, Chinstrap and Gentoo penguins distinguished by species and separate fitted lines.', 'Penguins grouped by species')],
  'quiz-5-05': [figure('quiz-5-05-table', 'Tenant origins table for 26 malls in 2023 and 2026, with counts, changes and percentages.', 'Tenant counts and proportions by place of origin'), figure('quiz-5-05-chart', 'Pie charts comparing the shares of mall tenants by place of origin in 2023 and 2026.', 'Tenant proportions in 2023 and 2026')],
  'quiz-5-08': [figure('quiz-5-08', 'Population waiting-time histogram and sampling-distribution histograms P, Q and R, all using a common scale and a reference line at 10 minutes.', 'Population and sample-mean histograms')],
};

export function repairQuestionContent(record) {
  const repair = questionRepairs[record.id];
  if (!repair) return record;
  const { replacements = [], append, ...fields } = repair;
  let question = fields.question ?? record.question;
  for (const [before, after] of replacements) {
    if (!question.includes(before)) throw new Error(`Question repair no longer matches ${record.id}`);
    question = question.replace(before, after);
  }
  if (append) question += `\n\n${append}`;
  return { ...record, ...fields, question };
}

export function questionParagraphs(text) {
  return text.split(/\n\s*\n/).flatMap((part) => part.trim()
    .split(/(?<=[.!?])\s+(?=[A-Z])|\s+(?=\((?:I|II|III|IV)\)\s+)/))
    .map((part) => part.replace(/\s+/g, ' ').trim()).filter(Boolean);
}

export function questionBlocks(question) {
  if (question.contentBlocks) return question.contentBlocks;
  const configured = QUESTION_TABLES[question.id];
  const tables = configured ? (Array.isArray(configured) ? configured : [configured]) : [];
  const blocks = [];
  const appendText = (text) => questionParagraphs(text).forEach((paragraph) => {
    blocks.push({ type: question.equations?.includes(paragraph) ? 'equation' : 'paragraph', text: paragraph });
  });
  let remaining = question.question;
  for (const table of tables) {
    const start = remaining.indexOf(table.marker);
    if (start < 0) throw new Error(`Missing question table marker: ${question.id}`);
    appendText(remaining.slice(0, start));
    blocks.push({ ...table, type: 'table' });
    remaining = remaining.slice(start + table.marker.length);
  }
  appendText(remaining);
  return [...blocks, ...(questionFigures[question.id] || [])];
}
