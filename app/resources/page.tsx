import Link from 'next/link';

const resourceGroups = [
  {
    title: 'Java language and platform',
    description: 'The authoritative language, API and platform documentation.',
    resources: [
      {
        label: 'dev.java — Learn Java',
        detail: 'Official learning material, tutorials and guides from the Java team.',
        url: 'https://dev.java/learn/',
      },
      {
        label: 'Java SE Documentation',
        detail: 'API documentation, guides and specifications for Java SE.',
        url: 'https://docs.oracle.com/en/java/',
      },
      {
        label: 'Java Language Specification',
        detail: 'The formal specification of Java language behavior.',
        url: 'https://docs.oracle.com/javase/specs/',
      },
    ],
  },
  {
    title: 'Build tools and engineering',
    description: 'Official references for common Java project tooling.',
    resources: [
      {
        label: 'Apache Maven',
        detail: 'Maven installation, project model and build lifecycle documentation.',
        url: 'https://maven.apache.org/guides/',
      },
      {
        label: 'Gradle User Manual',
        detail: 'Build configuration, dependency management and task execution.',
        url: 'https://docs.gradle.org/current/userguide/userguide.html',
      },
      {
        label: 'JUnit 5 User Guide',
        detail: 'Test authoring, execution and extension model.',
        url: 'https://junit.org/junit5/docs/current/user-guide/',
      },
    ],
  },
  {
    title: 'Spring and application development',
    description: 'Official references for building Java services.',
    resources: [
      {
        label: 'Spring Guides',
        detail: 'Practical walkthroughs for common Spring application tasks.',
        url: 'https://spring.io/guides',
      },
      {
        label: 'Spring Boot Reference',
        detail: 'Configuration, application features, production readiness and deployment.',
        url: 'https://docs.spring.io/spring-boot/reference/',
      },
      {
        label: 'Spring Framework Reference',
        detail: 'Core container, data access, web and integration documentation.',
        url: 'https://docs.spring.io/spring-framework/reference/',
      },
    ],
  },
  {
    title: 'Data and persistence',
    description: 'Standards and official references for data access.',
    resources: [
      {
        label: 'PostgreSQL Documentation',
        detail: 'SQL, administration, indexing, transactions and performance.',
        url: 'https://www.postgresql.org/docs/',
      },
      {
        label: 'Hibernate ORM User Guide',
        detail: 'ORM mapping, fetching, transactions and persistence behavior.',
        url: 'https://docs.jboss.org/hibernate/orm/current/userguide/html_single/Hibernate_User_Guide.html',
      },
    ],
  },
];

export const metadata = {
  title: 'Resources | Bytewise',
  description:
    'A curated library of official Java, Spring, testing, build and database documentation.',
};

export default function ResourcesPage() {
  return (
    <main className="mx-auto min-h-[70vh] max-w-7xl px-6 py-12 sm:py-16">
      <nav aria-label="Breadcrumb" className="text-sm text-slate-500">
        <Link href="/" className="hover:text-sky-700">
          Home
        </Link>
        <span className="mx-2" aria-hidden="true">
          /
        </span>
        <span aria-current="page">Resources</span>
      </nav>
      <header className="mt-8 max-w-3xl">
        <p className="text-sm font-semibold uppercase tracking-widest text-sky-700 dark:text-sky-400">
          Trusted references
        </p>
        <h1 className="mt-3 text-4xl font-semibold tracking-tight sm:text-5xl">
          Learning resources
        </h1>
        <p className="mt-4 text-lg leading-8 text-slate-600 dark:text-slate-300">
          A curated starting point for deeper study. We prioritize official documentation and
          primary references, then connect them to Bytewise topics as the library grows.
        </p>
      </header>
      <div className="mt-10 space-y-10">
        {resourceGroups.map((group) => (
          <section key={group.title}>
            <div className="max-w-2xl">
              <h2 className="text-xl font-semibold">{group.title}</h2>
              <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">
                {group.description}
              </p>
            </div>
            <ul className="mt-4 grid gap-3 md:grid-cols-2">
              {group.resources.map((resource) => (
                <li
                  key={resource.url}
                  className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900"
                >
                  <a
                    href={resource.url}
                    target="_blank"
                    rel="noreferrer"
                    className="font-semibold text-sky-700 underline-offset-4 hover:underline dark:text-sky-400"
                  >
                    {resource.label}
                    <span className="ml-1" aria-hidden="true">
                      ↗
                    </span>
                  </a>
                  <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">
                    {resource.detail}
                  </p>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </main>
  );
}
