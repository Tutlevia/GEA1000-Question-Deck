// Explicit repairs checked against the supplied solutions. Do not try to
// reconstruct lost mathematical layout with global text substitutions.
const equation = (text) => ({ type: 'equation', text });
const table = (headers, rows) => ({ type: 'table', headers, rows });

export const explanationRepairs = {
  'chapter-1-08': [
    'The study sampled from the outcome variable: 14 cases with MS and 14 controls without MS. This is a case-control study, so (A) is false and (B) is true. Asking about past exposure also introduces the possibility of recall bias.',
    'The non-response rate is (174 − 14) / 174 ≈ 92.0%, making non-response bias a concern; (C) is true.',
    'The sampling frame came from one hospital, which limits generalisation to all MS patients; (D) is true.',
  ],
  'chapter-1-14': [
    'A valid probability sampling plan must give every student a positive chance of selection. A six-sided die can only choose starting positions 1 to 6.',
    'Students in positions 7 to 10, 17 to 20, 27 to 30, and so on through 997 to 1000 can never be selected. This is therefore non-probability sampling, even though the starting position was chosen randomly.',
  ],
  'chapter-2-01': [
    'For the marginal proportion, divide the middle-income column total by the grand total.',
    equation('p(Middle income) = 58 / 156 × 100% ≈ 37.18%'),
    'For the joint proportion, divide the number of low-income females by the grand total.',
    equation('p(Female and Low income) = 26 / 156 × 100% ≈ 16.67%'),
  ],
  'chapter-2-02': [
    'Restrict attention to the low-income group. Among its workaholics, 25 have high blood pressure out of 25 + 75 people.',
    equation('p(HBP | Workaholic) = 25 / (25 + 75) = 0.25 = 25%'),
    'There are 25 + 25 = 50 people with high blood pressure among all 25 + 75 + 25 + 80 = 205 low-income people.',
    equation('p(HBP) = 50 / 205 ≈ 0.2439 ≈ 24%'),
    'The requested whole-number percentages are 25 and 24.',
  ],
  'chapter-2-03': [
    'Compare conditional proportions rather than the equal counts of 20 students in a sports club.',
    equation('p(Sports club | Male) = 20 / (20 + 30) = 0.4'),
    equation('p(Sports club | Female) = 20 / (20 + 80) = 0.2'),
    'The proportions differ, so being in a sports club is associated with sex. The answer is (D).',
  ],
  'chapter-2-05': [
    'The table contains 150 people with heart disease and 30 smokers without heart disease, out of 270 people in total.',
    equation('p(Heart disease) = 150 / 270 = 5 / 9 ≈ 55.6%'),
    equation('p(Smoker and No heart disease) = 30 / 270 = 1 / 9 ≈ 11.1%'),
  ],
  'chapter-2-06': [
    'Conditioning on being male restricts the denominator to the 55 males in the table. Of these, 30 are middle-income earners.',
    equation('p(Middle income | Male) = 30 / (10 + 30 + 15) = 30 / 55 ≈ 54.5%'),
  ],
  'chapter-2-07': [
    'Complete the missing cells using the column and grand totals. There are 480 − 239 = 241 males. The remaining male cell is 241 − 72 − 65 − 20 = 84. Since half of 480 people wear spectacles, the remaining female cell is 240 − 72 − 84 − 34 = 50.',
    table(['Read weekly', 'Male: wear', 'Male: do not wear', 'Female: wear', 'Female: do not wear', 'Total'], [
      ['Yes', '72', '65', '50', 'Not determined', 'Not determined'], ['No', '84', '20', '34', 'Not determined', 'Not determined'], ['Total', '156', '85', '84', '155', '480'],
    ]),
    'The source table places the total 239 under the two female columns together; the male total is 241. Using the completed cells:',
    equation('(A) p(Yes and Wear spectacles) = (72 + 50) / 480 = 61 / 240'),
    equation('(B) p(Do not wear spectacles and Female) = (239 − 50 − 34) / 480 = 31 / 96'),
    equation('(C) p(No | Male) = (84 + 20) / 241 = 104 / 241'),
    equation('(D) p(Female | Wear spectacles) = (50 + 34) / 240 = 42 / 120'),
    '(A), (B), and (D) match the supplied statements; (C) does not.',
  ],
  'chapter-2-09': [
    'Department A has 90 − 30 = 60 females. With no association between gender and department, both departments have the same male-to-female ratio, 30 : 60 = 1 : 2. Department B therefore has 70 males.',
    table(['Department', 'Male', 'Female', 'Total'], [['A', '30', '60', '90'], ['B', '70', '140', '210'], ['Total', '100', '200', '300']]),
    equation('Total number of students = 90 + 210 = 300'),
  ],
  'chapter-2-13': [
    'Question A: Among people happy at work, 41% feel burnt out or exhausted, compared with 66% among those unhappy at work. This indicates a negative association between burnout and being happy at work.',
    'Question B: Among people unhappy at work, 72% often dread going to work, compared with 34% among those happy at work. This indicates a positive association between dread and being unhappy at work.',
    'Question C: Happiness at work is associated with both burnout and dread. It is therefore a confounder in the relationship between burnout and dread.',
  ],
  'chapter-2-14': [
    equation('Risk among smokers = 120 / 1000 = 0.12'),
    equation('Risk among non-smokers = 40 / 1000 = 0.04'),
    equation('Risk ratio = 0.12 / 0.04 = 3'),
    'Smokers have three times the observed risk of developing lung cancer. The association is positive.',
  ],
  'chapter-2-15': [
    'Combine the two kidney-stone groups to obtain the aggregated outcomes.',
    table(['Treatment', 'Success', 'Failure', 'Total'], [['A', '82', '18', '100'], ['B', '19 + x', '81 − x', '100']]),
    equation('Aggregated risk ratio (A versus B) = (82 / 100) / ((19 + x) / 100) = 82 / (19 + x)'),
    equation('Small stones: risk ratio = (81 / 90) / (19 / 20) = 18 / 19 < 1'),
    equation('Large stones: risk ratio = (1 / 10) / (x / 80) = 8 / x'),
    'The supplied solution seeks an aggregated ratio of at least 1 while both stratified ratios are below 1.',
    equation('82 / (19 + x) ≥ 1 and 8 / x < 1 ⇒ 8 < x ≤ 63'),
    'Thus Simpson’s paradox is possible. A strict reversal occurs for 8 < x < 63; at x = 63 the aggregate shows no association.',
  ],
  'chapter-2-16': [
    equation('Risk among vaccinated people = 48 / 800 = 0.06'),
    equation('Risk among unvaccinated people = 0.06 / 0.4 = 0.15'),
    equation('Unvaccinated flu cases = 0.15 × 600 = 90'),
    'A risk ratio of 0.4 means the vaccinated group has 40% of the risk in the baseline group.',
    equation('Relative risk reduction = (1 − 0.4) × 100% = 60%'),
  ],
  'chapter-2-18': [
    'Let x and y be the numbers of males and females. Since the cancer proportion is 40% in each group, it is also 40% overall; (A) is false.',
    equation('p(Cancer) = (0.4x + 0.4y) / (x + y) = 0.4'),
    '(B) is true: the stated cancer proportion is greater among smokers than among non-smokers.',
    '(C) is false: sex is not associated with cancer here, so it cannot be a confounder of the smoking–cancer relationship.',
    '(D) is true under the course’s association-based definition: smoking is associated with both sex and cancer. The complete answer is (B) and (D).',
  ],
  'chapter-2-19': [
    'Each age group shows a positive association between weekly egg consumption and dementia, but the aggregated association can differ because of Simpson’s paradox. The age-group odds ratios alone do not determine the overall odds ratio.',
    'The source gives the following possible tables. D means dementia and ND means no dementia.',
    table(['Outcome', '50–54 weekly', '50–54 daily', '55–59 weekly', '55–59 daily', '60–64 weekly', '60–64 daily'], [['D', '1', '1', '4', '34', '18', '42'], ['ND', '13', '22', '1', '15', '9', '40']]),
    equation('Aggregated odds ratio = (23 / 23) / (77 / 77) = 1'),
    table(['Outcome', '50–54 weekly', '50–54 daily', '55–59 weekly', '55–59 daily', '60–64 weekly', '60–64 daily'], [['D', '26', '4', '8', '1', '40', '21'], ['ND', '27', '7', '41', '9', '8', '8']]),
    equation('Aggregated odds ratio = (74 / 76) / (26 / 24) ≈ 0.90'),
    table(['Outcome', '50–54 weekly', '50–54 daily', '55–59 weekly', '55–59 daily', '60–64 weekly', '60–64 daily'], [['D', '20', '22', '5', '1', '45', '7'], ['ND', '7', '13', '17', '6', '44', '13']]),
    equation('Aggregated odds ratio = (70 / 68) / (30 / 32) ≈ 1.10'),
    'The overall odds ratio can be equal to, less than, or greater than 1. It cannot be determined from the given information.',
  ],
  'chapter-2-20': [
    '(A) is false and (B) is true. Compute the odds of recovery within each severity group.',
    equation('Mild flu: odds of recovery = (40 + 80) / (10 + 30) = 3'),
    equation('Severe flu: odds of recovery = (5 + 2) / (45 + 20) ≈ 0.108 < 1'),
    '(C) is true. The treatment-versus-control odds ratio exceeds 1 in each severity group.',
    equation('Mild flu: odds ratio = (40 / 10) / (80 / 30) = 1.5'),
    equation('Severe flu: odds ratio = (5 / 45) / (2 / 20) ≈ 1.11'),
    'Combining the groups gives the following table.',
    table(['Group', 'Recovered', 'Did not recover'], [['Treatment', '45', '55'], ['Control', '82', '50']]),
    equation('Combined odds ratio = (45 / 55) / (82 / 50) ≈ 0.499 < 1'),
    'The combined association reverses the positive association seen in both subgroups. This is Simpson’s paradox, and flu severity is a confounder. Hence (D) is also true.',
  ],
  'chapter-3-03': [
    '(A) is true. Sample variance is the sum of squared deviations from the mean divided by n − 1. A sum of nonnegative squared deviations is zero only if every data value equals the mean.',
    equation('sₓ² = [(x₁ − x̄)² + (x₂ − x̄)² + ⋯ + (xₙ − x̄)²] / (n − 1)'),
    '(B) is false. Multiplying every observation by 2 multiplies every squared deviation by 4, so the variance is multiplied by 4.',
    equation('Var(2x) = 4 Var(x)'),
    '(C) is false. Standard deviation is the square root of variance: if the variance is 5, the standard deviation is √5, not 25.',
    '(D) is false. The dataset {−2, −1, 0, 1, 2} has mean zero, but its sum of squares is 10, which differs from n − 1 = 4.',
  ],
  'chapter-3-04': [
    'Every student in group A scored less than every student in group B, so the mean of group A is strictly smaller than the mean of group B.',
    'Because both groups have 20 students, the combined mean is the average of the two group means.',
    equation('M = (mean of group A + mean of group B) / 2'),
    'It lies strictly between the two means. Therefore (B) is true.',
  ],
  'chapter-3-05': [
    'Statement 1: FALSE. The mid-range need not exceed the mid-hinge. Consider the five-number summary below.',
    table(['Minimum', 'Q₁', 'Median', 'Q₃', 'Maximum'], [['−10', '5', '10', '10', '20']]),
    equation('Mid-range = (minimum + maximum) / 2 = (−10 + 20) / 2 = 5'),
    equation('Mid-hinge = (Q₁ + Q₃) / 2 = (5 + 10) / 2 = 7.5'),
    'Statement 2: TRUE. If the mid-range equals the maximum, the minimum must also equal the maximum.',
    equation('(minimum + maximum) / 2 = maximum ⇒ minimum = maximum'),
    'All observations are then identical, so Q₁ and Q₃ equal that same value. The mid-hinge and mid-range are equal.',
    'Statement 3: TRUE. Both summaries can be negative. For example:',
    table(['Minimum', 'Q₁', 'Median', 'Q₃', 'Maximum'], [['−10', '−8', '−6', '−4', '−2']]),
    equation('Mid-range = (−10 − 2) / 2 = −6; mid-hinge = (−8 − 4) / 2 = −6'),
  ],
  'chapter-3-08': [
    equation('IQR = Q₃ − Q₁ = 18 − 15 = 3'),
    equation('Upper outlier fence = Q₃ + 1.5 × IQR = 18 + 4.5 = 22.5'),
    'The maximum value, 24, exceeds 22.5, so there is at least one high outlier.',
    equation('Lower outlier fence = Q₁ − 1.5 × IQR = 15 − 4.5 = 10.5'),
    'The minimum is 12, above the lower fence, so there are no low outliers. Only (C) is correct.',
  ],
  'chapter-3-11': [
    'Let x be the mother’s height and y the daughter’s height. The condition says y ≤ x / 2 for every point.',
    'Keeping all points below this boundary does not determine the direction of the best-fit line. Datasets satisfying the condition can have positive, negative, or zero correlation. Therefore there is insufficient information, and (D) is correct.',
  ],
  'chapter-3-13': [
    '(A) is true. Swapping the variables preserves the sign of the correlation, so the regression slope in the reverse direction is also positive.',
    '(B) is not justified because a shoulder girth of 141 cm is outside the observed range; that prediction would be extrapolation.',
    '(C) is not justified because a line fitted to predict height from shoulder girth cannot simply be inverted to predict shoulder girth from height.',
    '(D) is true. Subtracting 2 cm from every shoulder girth changes neither its standard deviation nor its correlation with height. The slope stays at 0.6.',
    equation('Regression slope = r × (sᵧ / sₓ)'),
  ],
  'chapter-3-15': [
    'Use the regression slope and the two means to find the intercept.',
    equation('m = r × (sᵧ / sₓ) = 0.5 × (2 / 1) = 1'),
    equation('b = ȳ − m x̄ = 5 − 1 × 4 = 1'),
    equation('Predicted y = x + 1; at x = 5, predicted y = 6'),
  ],
  'chapter-3-19': [
    '(A) is FALSE. Standard deviation is multiplied by the absolute value of the scale factor. For example, c = −2 doubles the standard deviation too.',
    equation('s_w = |c| sₓ'),
    '(B) is FALSE. For any negative c, the mean is multiplied by c and the standard deviation by −c, so the coefficient of variation changes sign; c need not be −1.',
    '(C) is FALSE. Negative scaling reverses the order of the quartiles. For c = −0.5:',
    equation('Q₁(w) = −0.5 Q₃(x); Q₃(w) = −0.5 Q₁(x)'),
    equation('IQR(w) = 0.5 × [Q₃(x) − Q₁(x)] = 0.5 IQR(x)'),
    '(D) is TRUE. Multiplying x by a negative number reverses the correlation’s sign. Adding a constant k to y leaves it unchanged.',
    equation('corr(cx, y + k) = −corr(x, y), for c < 0'),
  ],
  'chapter-4-01': [
    'Statement (I) is false. Of the 36 equally likely ordered dice outcomes, 21 have sum at most 7. Only 3 also have a second roll of 5 or 6.',
    equation('P(B | C) = P(B and C) / P(C) = (3 / 36) / (21 / 36) = 1 / 7'),
    equation('P(B) = 2 / 6 = 1 / 3; therefore P(B | C) < P(B)'),
    'Statement (II) is also false: there are 11 outcomes in A and C.',
    equation('P(A and C) = 11 / 36'),
    equation('P(A) × P(C) = (1 / 3) × (21 / 36) = 7 / 36'),
    'The values differ, so neither statement is true; the answer is (C).',
  ],
  'chapter-4-03': [
    equation('P(A) = 2 / 5; P(B) = 3 / 4'),
    equation('P(A | B) = P(A and B) / P(B) = 0.3 / 0.75 = 2 / 5 = P(A)'),
    'Thus A and B are independent. They are not mutually exclusive because P(A and B) = 0.3 > 0. Only statement (II) is true.',
  ],
  'chapter-4-05': [
    'Among the 250 negative tests, 72% have the disease: 180 people. The remaining 70 do not have the disease. Specificity is 70%, so there are 100 people without disease in total.',
    table(['Actual status', 'Positive test', 'Negative test', 'Total'], [['Disease', '720', '180', '900'], ['No disease', '30', '70', '100'], ['Total', '750', '250', '1000']]),
    equation('Sensitivity = P(Positive | Disease) = 720 / 900 = 80%'),
  ],
  'chapter-4-06': [
    'For convenience, suppose 1000 people test positive. Of these, 600 are infected and 400 are not. Let x and y be the total numbers infected and not infected.',
    equation('Sensitivity: 0.90 = 600 / x ⇒ x = 600 / 0.90 ≈ 666.67'),
    equation('Specificity: 0.99 = (y − 400) / y ⇒ 0.01y = 400 ⇒ y = 40000'),
    equation('Base rate = x / (x + y) × 100% ≈ 666.67 / 40666.67 × 100% ≈ 1.64%'),
    'The closest option is (C), 1.6%.',
  ],
  'chapter-4-08': [
    '(A) and (B) are true. Mutually exclusive events have zero intersection probability. Since both event probabilities are positive, their product is positive, so they cannot also be independent.',
    equation('Mutually exclusive: P(E and F) = 0; independent: P(E and F) = P(E) × P(F)'),
    '(C) is true. Since P(E or F) cannot exceed 1, a sum P(E) + P(F) greater than 1 forces a positive intersection.',
    equation('P(E and F) = P(E) + P(F) − P(E or F) > 0'),
    '(D) is false. For a fair die, take E = {1} and F = {1, 2}. Their probabilities sum to 1/2, yet they overlap at outcome 1.',
  ],
  'chapter-4-09': [
    equation('P(Pass | Male) = 1 − 0.4 = 0.6'),
    equation('P(Pass | Female) = 1 − 0.7 = 0.3'),
    'Apply the law of total probability, weighting the two pass rates by the population proportions.',
    equation('P(Pass) = 0.6 × 0.7 + 0.3 × 0.3 = 0.51'),
  ],
  'chapter-4-10': [
    'First calculate the probability that a lens is both faulty and made by A, then the total probability of a faulty lens.',
    equation('P(A and Faulty) = 0.6 × 0.07 = 0.042'),
    equation('P(Faulty) = 0.6 × 0.07 + 0.4 × 0.09 = 0.078'),
    'Apply Bayes’ rule.',
    equation('P(A | Faulty) = 0.042 / 0.078 ≈ 0.54'),
  ],
  'chapter-4-14': [
    'Both intervals use the same sample mean as their centre.',
    equation('Sample mean = (2.46 + 2.94) / 2 = 2.70'),
    equation('99% margin of error = 3.01 − 2.70 = 0.31'),
    equation('99% lower bound = 2.70 − 0.31 = 2.39'),
  ],
  'chapter-4-17': [
    'Compare the conditional proportions in the sample.',
    equation('p(Late | Staying in hall) = 200 / 350 ≈ 0.571'),
    equation('p(Late | Not staying in hall) = 390 / 650 = 0.600'),
    'The proportion is lower among hall residents, indicating a negative association in the sample; (B) is true and (A) is false.',
    'For the population hypothesis test, 0.3809 > 0.05. There is insufficient evidence to reject the null hypothesis of no association. Therefore (D) is true and (C) is false.',
  ],
  'quiz-5-02': [
    'The random start r is selected uniformly from {1, 2, …, k}. A particular unit is selected for exactly one of these k possible starting positions.',
    equation('P(Unit selected) = 1 / k'),
    'Units after the first k positions have the same probability: if r is selected, the units r + k, r + 2k, and so on are selected too. The answer is (B).',
  ],
  'quiz-5-03': [
    'Blank 1: The response variable in this fitted regression is reciprocal pressure, 1 / pressure. Its slope is the predicted increase in reciprocal pressure for each additional cubic inch of volume.',
    equation('1 / pressure = 0.0007 × volume − 0.00002'),
    'Thus Blank 1 is 0.0007 torr⁻¹. For Blank 2, substitute volume = 30 in³ and then take the reciprocal.',
    equation('1 / pressure = 0.0007 × 30 − 0.00002 = 0.02098'),
    equation('pressure = 1 / 0.02098 ≈ 47.66 torr ≈ 47.7 torr'),
  ],
  'quiz-5-05': [
    'Statement (I) is true: the reported number of tenants from China increased by 132.',
    'Statement (II) is false: the Singapore tenant count rose from 3260 to 3366. This is a change in a count, not a change measured in percentage points.',
    equation('Percentage increase in count = (3366 − 3260) / 3260 × 100% ≈ 3.25%'),
    equation('Change in share = 65.90% − 65.86% = 0.04 percentage points'),
    'The 0.04 percentage-point increase describes the share of all tenants, rather than the number of tenants. Only (I) is true.',
  ],
  'quiz-5-06': [
    equation('Risk among daily chilli eaters = 50 / (7950 + 50) = 0.00625'),
    equation('Risk among non-daily chilli eaters = 50 / (1950 + 50) = 0.025'),
    equation('Risk ratio = 0.00625 / 0.025 = 0.25'),
    'The daily chilli group has 25% of the observed risk in the baseline group.',
    equation('Relative risk reduction = (1 − 0.25) × 100% = 75%'),
  ],
  'quiz-5-07': [
    'The estimated standard error of a sample mean is the sample standard deviation divided by the square root of the sample size.',
    equation('SE = s / √n'),
    equation('Researcher A: SE = 40 / √100 = 4'),
    equation('Researcher B: SE = 40 / √400 = 2'),
    equation('Sample-size factor = 400 / 100 = 4'),
    equation('Standard-error reduction factor = 4 / 2 = 2'),
    'The four answers are 4, 2, 4, and 2. With standard deviation held fixed, quadrupling sample size halves the standard error.',
  ],
  'quiz-5-08': [
    'For samples of 2500 rides, the standard error of the sample mean is:',
    equation('SE = σ / √n = 5 / √2500 = 0.1 minute'),
    'Use the normal approximation for the central 95% of sample means.',
    equation('10 ± 1.96 × 0.1 = [9.804, 10.196] ≈ [9.8, 10.2] minutes'),
    'Blank 3: TRUE. Histogram Q is still right-skewed because n = 2 is too small for the sampling distribution of the mean to be approximately normal for this population.',
    'Blank 4: FALSE. The Central Limit Theorem concerns the distribution of sample means across repeated samples. The raw waiting times in one sample of 500 still come from the right-skewed population and need not form a bell-shaped histogram.',
  ],
};

// Recover answer values that the original CSV split off or mixed with working.
export const answerRepairs = {
  'chapter-2-01': '37.18; 16.67',
  'chapter-2-02': '25; 24',
  'chapter-2-18': '(B) and (D)',
  'chapter-3-05': '(A): FALSE; (B): TRUE; (C): TRUE',
  'chapter-4-10': '0.54',
  'chapter-4-14': '2.39',
};

export function explanationBlocks(question) {
  if (question.solutionBlocks) return question.solutionBlocks;
  const repaired = explanationRepairs[question.id];
  if (repaired) return repaired.map((block) => typeof block === 'string' ? { type: 'paragraph', text: block } : block);

  // Preserve intact wording; only group sentences for readable paragraph lengths.
  const text = (question.explanation || 'No additional explanation was included in the source file.')
    .replace(/^\s*[.!?]\s+/, '').replace(/Non-\s+response/g, 'Non-response').replace(/\s+/g, ' ').trim();
  const sentences = [...new Intl.Segmenter('en', { granularity: 'sentence' }).segment(text)].map((item) => item.segment.trim());
  const blocks = [];
  for (const sentence of sentences) {
    const previous = blocks.at(-1);
    const startsPart = /^(?:\([A-GIVX]+\)|Statement\s|Question\s|For \([A-G]\))/.test(sentence);
    if (previous && !startsPart && previous.text.length + sentence.length < 330) previous.text += ` ${sentence}`;
    else blocks.push({ type: 'paragraph', text: sentence });
  }
  return blocks;
}
