export type StudyPlan = { days: number; slug: string; name: string; pace: string; description: string };

export const studyPlans: StudyPlan[] = [
  { days: 7, slug: '7-day', name: '7-day sprint', pace: 'Fast revision', description: 'A high-intensity pass through the complete question bank for learners who already know the basics and want a structured refresh.' },
  { days: 30, slug: '30-day', name: '30-day plan', pace: 'Focused', description: 'A focused daily routine that balances breadth with time to revisit difficult concepts.' },
  { days: 60, slug: '60-day', name: '60-day plan', pace: 'Balanced', description: 'A balanced pace for building understanding while leaving room for notes and hands-on practice.' },
  { days: 90, slug: '90-day', name: '90-day plan', pace: 'Deep learning', description: 'A steady progression for learners combining the question bank with coding practice and project work.' },
];

export function getStudyPlan(slug: string) {
  return studyPlans.find((plan) => plan.slug === slug);
}
