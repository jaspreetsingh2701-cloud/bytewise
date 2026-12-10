---
title: Bytewise source-code security scanning
status: Approved
version: 1.0
last_updated: 2026-12-10
source_of_truth: true
related_adrs: []
---

# Bytewise source-code security scanning

## 1. Purpose and scope

This document describes how Bytewise uses GitHub CodeQL to identify security weaknesses in first-party source code, how scans are triggered, and how findings are triaged.

**CodeQL is a static application security testing (SAST) tool.** It analyzes source code and data flow to identify patterns that may represent vulnerabilities. It does not execute the application, prove that the application is secure, or replace security review and runtime testing.

The current repository workflow analyzes **JavaScript and TypeScript**. This includes the languages used by the Next.js application and its supporting code.

## 2. What CodeQL analyzes

CodeQL builds a queryable representation of the source code and evaluates security queries against it. Security queries can identify potentially unsafe flows from an input (a source) to a sensitive operation (a sink), along with other vulnerability patterns.

Examples of vulnerability classes that may be detected, depending on the language, query coverage and code pattern, include:

- Cross-site scripting (XSS) and unsafe handling of untrusted HTML.
- SQL or other injection risks.
- Command injection.
- Path traversal and unsafe file-system access.
- Server-side request forgery (SSRF).
- Unsafe deserialization or other insecure data-flow patterns.

These are examples of possible detection areas, not a promise that every instance or every vulnerability class is covered. Findings require human validation in the context of the application.

CodeQL is not primarily a dependency vulnerability scanner and does not replace npm audit, Dependabot or Trivy. It also does not replace secret scanning.

## 3. Repository configuration

The workflow is maintained at [`.github/workflows/codeql.yml`](../../.github/workflows/codeql.yml).

Current configuration:

| Setting | Repository configuration |
|---|---|
| Analyzed languages | JavaScript and TypeScript (`javascript-typescript`) |
| Build mode | `none` (appropriate for the configured interpreted-language analysis) |
| Pull requests | Opened, synchronized, reopened and marked ready for review when targeting `main` |
| Main branch | Every push to `main` |
| Scheduled scan | Every Tuesday at 03:41 UTC |
| Runner | `ubuntu-latest` |
| Job timeout | 20 minutes |
| Workflow permissions | `actions: read`, `contents: read`, `security-events: write` |
| Actions | Pinned to immutable commit SHAs in the workflow |

The schedule uses GitHub Actions cron syntax. GitHub may queue scheduled workflows, so the configured time is not a guaranteed exact start time.

The workflow uploads analysis results to GitHub code scanning. The existence of a workflow does not by itself mean that its status is configured as a required branch-protection check. Required-check policy is managed separately in repository settings.

## 4. Where to review results

1. Open the Bytewise repository on GitHub.
2. Select **Security**.
3. Open **Code scanning** (or **Code scanning alerts**, depending on the GitHub UI).
4. Open an alert to review its severity, description, affected file and location, and remediation guidance.
5. For pull-request analysis, inspect the CodeQL check and any code-scanning annotations on the PR.

Repository dashboard: [Bytewise Code Scanning](https://github.com/jaspreetsingh2701-cloud/bytewise/security/code-scanning).

An alert is a finding to investigate, not automatic proof of an exploitable vulnerability. Conversely, a clean scan is not proof that the application is free of security defects.

## 5. Finding triage and remediation

For every actionable finding:

1. **Understand the path.** Read the alert description and trace the relevant input, transformations and sensitive operation.
2. **Validate context.** Check whether the path is reachable and whether existing validation, encoding, parameterization or authorization controls actually mitigate the risk.
3. **Prioritize.** Consider CodeQL's severity and security category together with exploitability, exposure, affected data and application context.
4. **Fix at the trust boundary.** Prefer safe APIs, parameterized queries, context-appropriate output encoding, allowlists and explicit authorization. Avoid superficial changes that only hide the reported pattern.
5. **Add regression coverage.** Add or update tests that demonstrate the unsafe behavior is prevented, where practical.
6. **Re-run analysis.** Push the fix and verify the alert is resolved or updated by a subsequent scan.

Do not dismiss an alert solely to make a check green. If a finding is a genuine false positive or an accepted risk, document the technical rationale, evidence, owner and review/expiry date in the alert or the linked issue before dismissing it. Revisit exceptions when the relevant code or threat context changes.

If a credential is exposed, treat it as compromised and revoke or rotate it. Removing the value from the current source file does not invalidate it.

## 6. How CodeQL fits with the other controls

| Control | Main responsibility | What it does not replace |
|---|---|---|
| CodeQL | Static analysis of first-party source code and potentially unsafe data flows | Runtime testing, dependency scanning or secret scanning |
| ESLint | Code quality, correctness and selected security-oriented lint rules | Deep interprocedural security analysis |
| Gitleaks / GitHub secret scanning | Detecting credentials and secret-like values in repository content and commits | Source-code vulnerability analysis |
| Dependabot / npm audit | Dependency update and known-package vulnerability signals | Analysis of application-specific source-code flows |
| Trivy | Container, filesystem and dependency vulnerability/misconfiguration scanning | Full application source-code security review |
| Tests and manual review | Validate expected behavior, authorization and application-specific security properties | Broad automated vulnerability pattern discovery |

These controls are complementary. A passing result from one tool does not imply that the others are unnecessary.

## 7. Developer and reviewer expectations

- Keep the CodeQL workflow enabled and review changes to it like other security-sensitive CI configuration.
- Do not reduce workflow permissions without understanding the impact on result upload; do not add unrelated write permissions.
- Keep third-party Actions pinned to immutable commit SHAs and update them through reviewed PRs.
- Review new CodeQL alerts introduced by a PR before merging where the GitHub workflow surfaces them.
- Fix confirmed high-impact findings promptly; record ownership and a target date for findings that cannot be fixed immediately.
- Do not add broad suppressions or disable query suites to silence findings without a documented security rationale.
- Do not put secrets, production data or personal learner information into scan fixtures or logs.

## 8. Limitations and future changes

- CodeQL only analyzes languages and code paths supported by the configured workflow. Add another language only when the repository contains relevant code and the build/analysis mode has been validated.
- The current workflow uses the standard CodeQL analysis configuration; custom queries and custom query packs are not currently part of the baseline.
- CodeQL results depend on query coverage, code visibility and analysis configuration. Dynamic behavior, runtime configuration, infrastructure exposure and business-logic authorization defects may require other tests and review.
- GitHub feature availability, alert presentation and enforcement capabilities can depend on repository visibility and plan. Verify the repository's current settings rather than assuming a workflow alone enforces a merge gate.
- Revisit language coverage, query configuration and required-check policy when Bytewise adds backend services, new languages or production deployment.

## 9. References

- [CodeQL documentation](https://codeql.github.com/docs/).
- [GitHub: About code scanning with CodeQL](https://docs.github.com/en/code-security/code-scanning/introduction-to-code-scanning/about-code-scanning-with-codeql).
- [GitHub: About code scanning alerts](https://docs.github.com/en/code-security/code-scanning/managing-code-scanning-alerts/about-code-scanning-alerts).
- [Repository CodeQL workflow](../../.github/workflows/codeql.yml).
- [DevOps and engineering toolchain](../delivery/devops-and-engineering-toolchain-proposal.md).
