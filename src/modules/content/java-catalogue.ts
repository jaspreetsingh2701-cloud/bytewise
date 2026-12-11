import { javaQuestionPrompts } from './java-question-prompts';

export type ContentBlock =
  | { id: string; type: 'paragraph'; text: string }
  | { id: string; type: 'heading'; text: string }
  | { id: string; type: 'codeExample'; language: 'java'; filename?: string; code: string; output?: string }
  | { id: string; type: 'callout'; variant: 'note' | 'tip'; title: string; text: string }
  | { id: string; type: 'bulletList'; items: string[] }
  | { id: string; type: 'referenceList'; items: { label: string; url: string }[] };

export type QuestionSection = {
  id: string;
  title: string;
  blocks: ContentBlock[];
};

export type JavaQuestion = {
  questionId: string;
  stageNumber: number;
  stageTitle: string;
  answerStatus: 'complete' | 'prompt-only';
  slug: string;
  title: string;
  summary: string;
  technology: 'Java';
  category: string;
  topic: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  readingMinutes: number;
  status: 'published' | 'draft';
  versionContext: string;
  prerequisites: string[];
  objectives: string[];
  sections: QuestionSection[];
};

export type QuestionCollection = {
  slug: string;
  title: string;
  description: string;
  questionSlugs: string[];
};

export const javaQuestion: JavaQuestion = {
  questionId: 'J1.9',
  stageNumber: 1,
  stageTitle: 'Java language foundations',
  answerStatus: 'complete',
  slug: 'is-java-pass-by-value-or-pass-by-reference',
  title: 'Is Java pass-by-value or pass-by-reference?',
  summary:
    'Understand exactly what Java copies during a method call, and why mutating an object differs from reassigning a parameter.',
  technology: 'Java',
  category: 'Java Fundamentals',
  topic: 'Method invocation and parameter passing',
  difficulty: 'Beginner',
  readingMinutes: 8,
  status: 'published',
  versionContext: 'Core Java language behavior; examples use syntax supported by Java 8 and later.',
  prerequisites: ['Variables and primitive types', 'Objects and references', 'Methods and parameters'],
  objectives: [
    'Explain what Java copies when invoking a method.',
    'Predict what happens when a method changes a primitive parameter.',
    'Distinguish object mutation from reassignment of a reference parameter.',
  ],
  sections: [
    {
      id: 'short-answer',
      title: 'Short answer',
      blocks: [
        {
          id: 'answer',
          type: 'paragraph',
          text: 'Java is always pass-by-value. A method receives a copy of each argument value. For an object argument, that value is a reference to the object—not a copy of the object itself.',
        },
        {
          id: 'key-point',
          type: 'callout',
          variant: 'tip',
          title: 'The distinction to remember',
          text: 'The caller and the method parameter can refer to the same object. Mutating that object is observable by the caller, but assigning a new object to the local parameter does not replace the caller’s variable.',
        },
      ],
    },
    {
      id: 'mental-model',
      title: 'Build the mental model',
      blocks: [
        {
          id: 'mental-model-copy',
          type: 'paragraph',
          text: 'A primitive variable contains a primitive value. An object variable contains a reference value that identifies an object. During a method invocation, Java copies the argument value into the parameter. When that value is a reference, both reference values initially identify the same object.',
        },
        {
          id: 'reference-note',
          type: 'callout',
          variant: 'note',
          title: 'What is not copied?',
          text: 'The referenced object is not automatically cloned when passed to a method. Only the reference value is copied.',
        },
      ],
    },
    {
      id: 'primitive-example',
      title: 'Example 1: a primitive parameter',
      blocks: [
        {
          id: 'primitive-explanation',
          type: 'paragraph',
          text: 'The method changes its local copy of the integer. The caller’s variable remains unchanged.',
        },
        {
          id: 'primitive-code',
          type: 'codeExample',
          language: 'java',
          filename: 'PrimitiveParameter.java',
          code: 'class PrimitiveParameter {\n    static void changeNumber(int value) {\n        value = 99;\n    }\n\n    public static void main(String[] args) {\n        int original = 10;\n        changeNumber(original);\n        System.out.println(original); // 10\n    }\n}',
          output: '10',
        },
      ],
    },
    {
      id: 'object-mutation',
      title: 'Example 2: mutating an object',
      blocks: [
        {
          id: 'mutation-explanation',
          type: 'paragraph',
          text: 'The parameter receives a copied reference. Both references identify the same Profile instance, so changing its city field is visible through the caller’s reference.',
        },
        {
          id: 'mutation-code',
          type: 'codeExample',
          language: 'java',
          filename: 'ObjectMutation.java',
          code: 'class Profile {\n    String city;\n\n    Profile(String city) {\n        this.city = city;\n    }\n}\n\nclass ObjectMutation {\n    static void changeCity(Profile profile) {\n        profile.city = "Delhi";\n    }\n\n    public static void main(String[] args) {\n        Profile user = new Profile("Pune");\n        changeCity(user);\n        System.out.println(user.city); // Delhi\n    }\n}',
          output: 'Delhi',
        },
      ],
    },
    {
      id: 'reference-reassignment',
      title: 'Example 3: reassigning the local reference',
      blocks: [
        {
          id: 'reassignment-explanation',
          type: 'paragraph',
          text: 'This method changes which object its local parameter refers to. It does not change the reference stored in the caller’s user variable.',
        },
        {
          id: 'reassignment-code',
          type: 'codeExample',
          language: 'java',
          filename: 'ReferenceReassignment.java',
          code: 'class Profile {\n    String city;\n\n    Profile(String city) {\n        this.city = city;\n    }\n}\n\nclass ReferenceReassignment {\n    static void replaceProfile(Profile profile) {\n        profile = new Profile("Mumbai");\n    }\n\n    public static void main(String[] args) {\n        Profile user = new Profile("Pune");\n        replaceProfile(user);\n        System.out.println(user.city); // Pune\n    }\n}',
          output: 'Pune',
        },
      ],
    },
    {
      id: 'testing',
      title: 'Testing and validation',
      blocks: [
        {
          id: 'testing-intro',
          type: 'paragraph',
          text: 'Before running an example, predict its output. Then test the three distinct behaviors: primitive reassignment, object mutation and local reference reassignment.',
        },
        {
          id: 'testing-cases',
          type: 'bulletList',
          items: [
            'Changing a primitive parameter does not change the caller’s primitive variable.',
            'Mutating a mutable object through the parameter can be observed by the caller.',
            'Reassigning the local reference parameter does not replace the caller’s reference.',
          ],
        },
      ],
    },
    {
      id: 'common-mistakes',
      title: 'Common mistakes',
      blocks: [
        {
          id: 'mistakes',
          type: 'bulletList',
          items: [
            'Saying Java passes objects by reference. Java passes a copied reference value.',
            'Assuming pass-by-value means the object itself is copied.',
            'Confusing mutation of a shared object with reassignment of a local parameter.',
            'Assuming every object can be mutated; immutable objects do not expose in-place state changes.',
          ],
        },
      ],
    },
    {
      id: 'best-practices',
      title: 'Best practices and design implications',
      blocks: [
        {
          id: 'practices',
          type: 'bulletList',
          items: [
            'Make methods that mutate caller-owned objects explicit in their names and contracts.',
            'Prefer immutable value objects when they make state and ownership easier to reason about.',
            'Avoid surprising side effects; document meaningful mutation behavior.',
            'Use defensive copies when an API must protect its internal mutable state.',
          ],
        },
      ],
    },
    {
      id: 'follow-ups',
      title: 'Follow-up questions',
      blocks: [
        {
          id: 'follow-up-list',
          type: 'bulletList',
          items: [
            'What is the difference between a primitive variable and an object reference?',
            'Why can two variables refer to the same object?',
            'How do arrays behave when passed to methods?',
            'What is the difference between == and equals() for objects?',
            'Does Java copy an object when a method receives an object argument?',
          ],
        },
      ],
    },
    {
      id: 'real-world',
      title: 'Real-world relevance',
      blocks: [
        {
          id: 'real-world-text',
          type: 'paragraph',
          text: 'This behavior matters when passing collections, DTOs and domain objects into service methods. A method that mutates a shared collection may affect other code holding a reference to it. Understanding the parameter model helps developers reason about side effects, defensive copying and thread safety.',
        },
      ],
    },
    {
      id: 'summary',
      title: 'Summary',
      blocks: [
        {
          id: 'summary-text',
          type: 'paragraph',
          text: 'Java copies argument values at method invocation. For object arguments, the copied value is a reference. Mutating the referenced object can be visible to the caller; reassigning the method’s local parameter cannot replace the caller’s variable.',
        },
      ],
    },
    {
      id: 'references',
      title: 'References',
      blocks: [
        {
          id: 'reference-list',
          type: 'referenceList',
          items: [
            {
              label: 'Java Language Specification, Java SE 21 — Method Invocation Expressions',
              url: 'https://docs.oracle.com/javase/specs/jls/se21/html/jls-15.html#jls-15.12',
            },
            {
              label: 'The Java Tutorials — Passing Information to a Method',
              url: 'https://docs.oracle.com/javase/tutorial/java/javaOO/arguments.html',
            },
          ],
        },
      ],
    },
  ],
};

export const javaQuestions: JavaQuestion[] = [
  ...javaQuestionPrompts.map(
    (prompt): JavaQuestion => ({
      questionId: prompt.id,
      stageNumber: prompt.stageNumber,
      stageTitle: prompt.stageTitle,
      answerStatus: 'prompt-only',
      slug: prompt.slug,
      title: prompt.title,
      summary: 'This question is available in the Java course question bank. Its detailed explanation and worked examples are being prepared.',
      technology: 'Java',
      category: prompt.stageTitle,
      topic: prompt.stageTitle,
      difficulty: prompt.difficulty,
      readingMinutes: 2,
      status: 'published',
      versionContext: 'Question prompt published; detailed answer content is not yet available.',
      prerequisites: [],
      objectives: [],
      sections: [],
    }),
  ),
  javaQuestion,
].sort((left, right) => {
  if (left.stageNumber !== right.stageNumber) {
    return left.stageNumber - right.stageNumber;
  }

  return Number(left.questionId.split('.')[1]) - Number(right.questionId.split('.')[1]);
});

export const javaCollections: QuestionCollection[] = [
  {
    slug: 'fundamentals',
    title: 'Java Course Question Bank',
    description: 'Browse all 222 Java questions across 16 stages, from language fundamentals through Spring, distributed systems and the Paynex capstone.',
    questionSlugs: javaQuestions.map((question) => question.slug),
  },
];

export function getPublishedJavaQuestion(slug: string): JavaQuestion | undefined {
  return javaQuestions.find((question) => question.slug === slug && question.status === 'published');
}

export function getJavaCollection(slug: string): QuestionCollection | undefined {
  return javaCollections.find((collection) => collection.slug === slug);
}

export function getPublishedQuestionsForCollection(collection: QuestionCollection): JavaQuestion[] {
  return collection.questionSlugs
    .map((slug) => getPublishedJavaQuestion(slug))
    .filter((question): question is JavaQuestion => question !== undefined);
}

export function getPublishedQuestionsForStage(stageNumber: number): JavaQuestion[] {
  return javaQuestions.filter(
    (question) => question.stageNumber === stageNumber && question.status === 'published',
  );
}
