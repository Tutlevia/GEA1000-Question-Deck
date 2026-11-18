// Transcribed and visually checked against Quiz 6 solutions.pdf.
// Keep structure explicit so equations, tables, figures, and answer controls
// cannot be confused with text extracted from a PDF.
const p = (text) => ({ type: 'paragraph', text });
const eq = (text) => ({ type: 'equation', text });
const table = (headers, rows) => ({ type: 'table', headers, rows });
const figure = (name, alt, caption) => ({ type: 'figure', src: `/figures/${name}.png`, alt, caption });

function question(number, pages, contentBlocks, choices, answer, solutionBlocks) {
  const text = (blocks) => blocks.flatMap((block) => block.type === 'table'
    ? [block.headers.join(' '), ...block.rows.map((row) => row.join(' '))]
    : block.text || []).join('\n\n');
  return {
    id: `quiz-6-${String(number).padStart(2, '0')}`,
    source: 'Quiz 6', question_number: String(number),
    source_file: 'Quiz 6 solutions.pdf', source_pages: pages,
    question: text(contentBlocks),
    options: choices.map((choice, index) => `(${'ABCDEFG'[index]}) ${choice}`).join(' '),
    answer, explanation: text(solutionBlocks),
    has_diagram: contentBlocks.some((block) => block.type === 'figure') ? 'yes' : 'no',
    contentBlocks, solutionBlocks,
  };
}

export const quiz6Questions = [
  question(1, [1], [
    p('A researcher wishes to conduct a medical trial to test a new drug (a cream) to treat plaque psoriasis, an uncomfortable skin condition. For all 100 participants enrolled in the study, the researcher first measures their median age, which is 56, and there are exactly 50 participants aged 56 years or below.'),
    p('The researcher delegates assignment to his student research assistant, who selects 25 participants from “above 56 years” and 25 from “56 years or below” for the treatment group and does the same for the control group. The treatment group receives the trial drug cream; the control group receives a placebo cream identical in all aspects except that it has no active drug ingredient.'),
    p('Based only on the above information, which statements must be true? Select all that apply.'),
  ], [
    'This is an observational study.',
    'Non-random assignment is used in this study.',
    'The described method of assignment ensures that the distributions of ages in both groups are similar.',
    'It is possible to achieve double blinding in this study.',
  ], '(B) and (D)', [
    p('(A) is false. Researchers controlled assignment to the treatment and control groups, so this is an experiment.'),
    p('(B) is true in the supplied design: no random mechanism is used to assign subjects to the groups.'),
    p('(C) is false. Equal numbers above and below 56 do not guarantee similar age distributions. The treatment group could contain very young and very old participants, while the control group contains people close to 56.'),
    p('(D) is true. The assistant can manage assignment while the researcher collecting outcomes remains unaware of each participant’s group. The identical placebo and treatment creams also allow participants to be blinded.'),
  ]),
  question(2, [1, 2], [
    p('Choose the scenarios below that fulfil probability sampling. Select all that apply.'),
  ], [
    'A study measures body fat percentage among Singaporeans. Within each ethnicity category—Chinese, Malay, Indian, and Others—200 participants are randomly selected to obtain the sample.',
    'A study measures secondary school students’ social media usage. Of all secondary schools, 20 are randomly selected. Then 50 students are randomly selected from each selected school.',
    'After a compulsory AI literacy module for all incoming freshmen, a survey investigates its perceived impact on those students at the end of one semester. The 300 classes, each containing 25 students, are treated as distinct strata. Five students are randomly selected from each class.',
    'An online shopping platform gives a pop-up feedback survey for every 50th transaction after the campaign starts. A random number generator selects the first transaction from 1 to 50, and every 50th transaction thereafter is selected. The population size is estimated rather than known exactly.',
  ], '(A), (B), (C) and (D)', [
    p('Probability sampling gives every unit in the population a known, nonzero chance of selection. All four scenarios meet this condition.'),
    p('(A) uses disproportionate stratified sampling. Equal sample sizes across ethnicity categories do not prevent selection from being probabilistic within each category.'),
    p('(B) uses random selection at both the school and student stages. Sampling only some students within the selected schools still gives all students a known, nonzero chance of selection.'),
    p('(C) treats classes as strata and randomly selects within every class. Each student has selection probability 5 / 25.'),
    p('(D) uses a random start for systematic sampling. Every transaction has a 1 / 50 selection probability; the exact final population size need not be known in advance.'),
  ]),
  question(3, [2, 3], [
    p('The table shows summary statistics for numerical variables X and Y. The variable Y is obtained by applying the same transformation to every value of X.'),
    table(['Variable', 'Median', 'Mean', 'IQR', 'Range'], [['X', '10', '12', '16', '24'], ['Y', '−5', '−6', '8', '12']]),
    p('By comparing the summary statistics, which transformation could have been performed on X to obtain Y?'),
  ], [
    'Subtracting 8 from all values of X.',
    'Subtracting 12 from all values of X.',
    'Multiplying all values of X by −2.',
    'Multiplying all values of X by −0.5.',
  ], '(D)', [
    p('Adding or subtracting a constant does not change the IQR or range, so (A) and (B) cannot explain the table. Both spreads are halved, so the scale factor must have absolute value 0.5.'),
    eq('IQR = Q₃ − Q₁; IQR(Y) / IQR(X) = 8 / 16 = 0.5'),
    eq('Range(Y) / Range(X) = 12 / 24 = 0.5'),
    p('Multiplication by −0.5 also gives the stated median and mean.'),
    eq('Median(Y) = 10 × (−0.5) = −5; Mean(Y) = 12 × (−0.5) = −6'),
    eq('IQR(Y) = 16 × |−0.5| = 8; Range(Y) = 24 × |−0.5| = 12'),
    p('All four summary statistics agree with option (D).'),
  ]),
  question(4, [3, 4], [
    p('The two scatter plots show the relationship between GDP per capita and life expectancy at birth for the same set of countries. Plot A shows life expectancy against GDP per capita. Plot B shows life expectancy against ln(GDP per capita).'),
    figure('quiz-6-04-gdp', 'Plot A: life expectancy in years against GDP per capita in US dollars, showing an increasing curved relationship.', 'Plot A: Life expectancy against GDP per capita'),
    figure('quiz-6-04-log-gdp', 'Plot B: life expectancy in years against the natural logarithm of GDP per capita, showing an approximately linear increasing relationship.', 'Plot B: Life expectancy against ln(GDP per capita)'),
    p('Which statements are correct? Select all that apply.'),
  ], [
    'Using ln(GDP per capita) as the independent variable is more appropriate than GDP per capita when fitting a linear regression model with life expectancy as the dependent variable.',
    'If the axes in Plot B were reversed, with life expectancy on the horizontal axis and ln(GDP per capita) on the vertical axis, the correlation coefficient would remain unchanged.',
    'If GDP per capita in Plot A were expressed in thousands of US dollars instead of US dollars, the correlation coefficient between GDP per capita and life expectancy would change.',
    'The plots provide evidence of an association between GDP per capita and life expectancy, but do not establish that higher GDP per capita causes higher life expectancy.',
  ], '(A), (B) and (D)', [
    p('(A) is true. The relationship in Plot A is curved, while Plot B is approximately linear. The log-transformed predictor is therefore more appropriate for a linear regression.'),
    p('(B) is true. Interchanging the two variables leaves their correlation coefficient unchanged.'),
    p('(C) is false. Expressing GDP in thousands of dollars multiplies every predictor value by the positive constant 0.001. Positive rescaling does not change correlation.'),
    p('(D) is true. The plots show association, but association alone does not establish causation.'),
  ]),
  question(5, [4, 5], [
    p('A cohort study follows 1000 adults for five years to investigate whether regular vaping is associated with developing lung diseases. At the beginning, participants are classified as Regular vapers or Non-vapers. At the end, the proportion who developed lung diseases is calculated for each group.'),
    p('Consider the following statements.'),
    p('(I) For this study, the odds ratio is the ratio of the proportions of those who developed lung diseases between the groups.'),
    p('(II) Because participants were classified by vaping status at the beginning and observed for a period of years, a risk ratio for the participants can be computed directly.'),
    p('(III) One can only compute the risk ratio here, not the odds ratio.'),
    p('Which statements are TRUE?'),
  ], ['(I) only.', '(II) only.', 'Both (II) and (III).', 'None of the statements is true.'], '(B)', [
    p('(I) is false. An odds ratio compares odds, not proportions; the ratio of the disease proportions is the risk ratio.'),
    p('(II) is true. Following the groups over time allows the disease risk in each group to be calculated and compared directly.'),
    p('(III) is false. An odds ratio can also be computed for a cohort study. Only (II) is true, so the answer is (B).'),
  ]),
  question(6, [5, 6], [
    p('A study at NUS investigates whether regular energy-drink consumption is associated with poor sleep quality among university students. Students are classified as Junior (Years 1 and 2) or Senior (Year 3 and above). They report whether they regularly consume energy drinks (Yes or No) and whether their sleep quality is good or poor.'),
    p('Junior students:'),
    table(['Regular energy drinks', 'Poor sleep', 'Good sleep'], [['Yes', '30', '20'], ['No', '45', '55']]),
    p('Senior students:'),
    table(['Regular energy drinks', 'Poor sleep', 'Good sleep'], [['Yes', '12', '60'], ['No', '5', '35']]),
    p('The direction of the association between regular energy-drink consumption and poor sleep quality in each student group is (BLANK 1) (positive / negative).'),
    p('This direction is (BLANK 2) (reversed / the same) when considering the entire NUS student sample. Therefore, Simpson’s paradox is (BLANK 3) (observed / not observed).'),
  ], [], 'positive; reversed; observed', [
    p('Blank 1: positive. Compare the odds of poor sleep among regular consumers with those among non-consumers in each student group.'),
    eq('Junior odds ratio = (30 / 20) / (45 / 55) ≈ 1.83 > 1'),
    eq('Senior odds ratio = (12 / 60) / (5 / 35) = 1.4 > 1'),
    p('Both groups show a positive association. When the groups are combined, the table becomes:'),
    table(['Regular energy drinks', 'Poor sleep', 'Good sleep'], [['Yes', '42', '80'], ['No', '50', '90']]),
    eq('Combined odds ratio = (42 / 80) / (50 / 90) = 0.945 < 1'),
    p('Blank 2: reversed. The combined sample shows a negative association, reversing the positive association within both groups.'),
    p('Blank 3: observed. This reversal is Simpson’s paradox.'),
  ]),
  question(7, [6, 7], [
    p('A researcher takes a simple random sample of 100 students from the whole NUS student population and obtains an average sleeping time of 6.8 hours. A second researcher takes another simple random sample of 100 students from the same population and obtains an average of 7.2 hours.'),
    p('A student argues: “Since both samples were selected using simple random sampling from the same population of NUS students, the two sample means should be identical. The difference suggests that the sampling procedure was not carried out correctly.”'),
    p('Which statement best explains the flaw in the student’s argument?'),
  ], [
    'Simple random sampling ensures that every sample is representative of the population.',
    'Simple random sampling reduces selection bias but does not eliminate sampling variability.',
    'Simple random sampling eliminates sampling variability when the sample size is sufficiently large.',
    'The difference between the two sample means proves that the population mean has changed.',
  ], '(B)', [
    p('(A) is incorrect. Simple random sampling gives every possible sample of a given size an equal chance of selection; it does not guarantee that every realised sample is representative.'),
    p('(B) is correct. Random sampling reduces selection bias, but different samples can contain different people and produce different means. This is sampling variability.'),
    p('(C) is incorrect. A larger sample generally reduces sampling variability but does not eliminate it.'),
    p('(D) is incorrect. Different sample means from the same population do not prove that its mean changed. Sampling variability can explain the difference.'),
  ]),
  question(8, [7, 8], [
    p('A manufacturer claims that its power banks last 10 hours on average on a single charge. Bob suspects that the true mean is less than 10 hours. He tests a random sample of 10 power banks and obtains:'),
    eq('n = 10; x̄ = 8.3 hours; s = 3 hours; population standard deviation σ unknown'),
    p('Bob calculates a 90% confidence interval using the following formula and obtains [6.74, 9.86].'),
    eq('x̄ ± z* × (s / √n)'),
    p('He also runs a z-test using s as an approximation to the population standard deviation and obtains a p-value of 0.037.'),
    p('At the 90% confidence level, you may assume z* = 1.645 and t* = 1.833 for a sample size of 10. Which statements are correct? Select all that apply.'),
  ], [
    'For constructing the 90% confidence interval, Bob should use t* instead of z* because the population standard deviation is unknown.',
    'If Bob used x̄ ± t* × (s / √n) to construct his 90% confidence interval, the resulting interval would be narrower.',
    'A p-value of 0.037 means there is a 3.7% chance that the manufacturer’s claim is true.',
    'For Bob’s reported z-test, the p-value is the probability of obtaining a sample mean of 8.3 hours or lower, assuming the null hypothesis is true.',
  ], '(A) and (D)', [
    p('(A) is true in the supplied solution. When the population standard deviation is unknown, use the sample standard deviation and the t* critical value for the interval.'),
    eq('90% t interval = x̄ ± t* × (s / √n) = 8.3 ± 1.833 × (3 / √10)'),
    p('(B) is false. Since t* = 1.833 is larger than z* = 1.645, the t interval has a larger margin of error and is wider.'),
    p('(C) is false. A p-value is not the probability that the null hypothesis is true. It describes results at least as extreme as those observed in the direction of the alternative, assuming H₀ is true.'),
    eq('H₀: μ = 10 hours; H₁: μ < 10 hours'),
    p('(D) is true. For Bob’s reported lower-tailed z-test, the p-value is the probability of a sample mean of 8.3 hours or lower, assuming H₀. The reported test and p-value are retained as given in the question.'),
  ]),
];
