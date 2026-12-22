export type Question = {
  id: string;
  prompt: string;
  options: readonly string[];
  answer: number;
  explanation: string;
};

/** Only a fully answered assessment can be scored; invalid indices are not answers. */
export function grade(questions: readonly Question[], answers: Record<string, number>) {
  const complete = questions.length > 0 && questions.every((q) => {
    const choice = answers[q.id];
    return choice !== undefined && Number.isInteger(choice) && choice >= 0 && choice < q.options.length;
  });
  if (!complete) return null;
  const correct = questions.filter((q) => answers[q.id] === q.answer).length;
  return { correct, total: questions.length };
}