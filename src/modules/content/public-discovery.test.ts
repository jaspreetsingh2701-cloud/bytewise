import { describe, expect, it } from 'vitest';
import { javaQuestions } from './java-catalogue';
import { getJavaCategories, getJavaCategoryBySlug } from './public-discovery';
import { studyPlans, getStudyPlan } from './study-plans';

describe('public learning discovery', () => {
  it('exposes every curriculum stage as a category with its published questions', () => {
    const categories = getJavaCategories();
    expect(categories).toHaveLength(16);
    expect(categories.reduce((total, category) => total + category.questions.length, 0)).toBe(javaQuestions.length);
    expect(categories.every((category) => category.questions.every((question) => question.status === 'published'))).toBe(true);
  });

  it('resolves valid category routes and rejects unknown slugs', () => {
    expect(getJavaCategoryBySlug('stage-0')?.title).toBe('Developer setup and Java orientation');
    expect(getJavaCategoryBySlug('stage-99')).toBeUndefined();
    expect(getJavaCategoryBySlug('not-a-stage')).toBeUndefined();
  });

  it('provides the four supported study plan durations', () => {
    expect(studyPlans.map((plan) => plan.days)).toEqual([7, 30, 60, 90]);
    expect(getStudyPlan('30-day')?.days).toBe(30);
    expect(getStudyPlan('unknown')).toBeUndefined();
  });
});
