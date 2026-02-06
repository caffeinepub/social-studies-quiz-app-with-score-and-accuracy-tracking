/**
 * Calculate accuracy percentage from correct answers and total questions.
 * Returns a whole number percentage (0-100).
 */
export function calculateAccuracy(correctAnswers: number, totalQuestions: number): number {
  if (totalQuestions === 0) return 0;
  return Math.round((correctAnswers / totalQuestions) * 100);
}

/**
 * Format accuracy as a percentage string.
 */
export function formatAccuracy(correctAnswers: number, totalQuestions: number): string {
  const accuracy = calculateAccuracy(correctAnswers, totalQuestions);
  return `${accuracy}%`;
}

/**
 * Calculate score based on correct answers.
 * Rule: 10 points per correct answer.
 */
export function calculateScore(correctAnswers: number): number {
  return correctAnswers * 10;
}
