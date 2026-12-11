import { javaQuestions } from './java-catalogue';
import { javaQuestionStages } from './java-question-prompts';

export function getJavaCategorySlug(stageNumber: number): string {
  return \`stage-\${stageNumber}\`;
}

export function getJavaCategoryBySlug(slug: string) {
  const match = /^stage-(\d+)$/.exec(slug);
  if (!match) return undefined;
  const stageNumber = Number(match[1]);
  const stage = javaQuestionStages.find((item) => item.number === stageNumber);
  if (!stage) return undefined;
  const questions = javaQuestions.filter(
    (question) => question.status === 'published' && question.stageNumber === stageNumber,
  );
  return { ...stage, slug, questions };
}

export function getJavaCategories() {
  return javaQuestionStages.map((stage) => ({
    ...stage,
    slug: getJavaCategorySlug(stage.number),
    questions: javaQuestions.filter(
      (question) => question.status === 'published' && question.stageNumber === stage.number,
    ),
  }));
}
