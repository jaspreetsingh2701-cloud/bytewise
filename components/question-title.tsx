'use client';

import { useEffect, useRef } from 'react';

export function QuestionTitle({ title }: { title: string }) {
  const headingRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    headingRef.current?.focus();
  }, []);

  return (
    <h1
      ref={headingRef}
      id="question-title"
      tabIndex={-1}
      className="mt-5 text-3xl font-semibold tracking-tight focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-600 sm:text-4xl"
    >
      {title}
    </h1>
  );
}
