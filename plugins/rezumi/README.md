# Rezumi

Job-search help for your AI agent, built around [Rezumi](https://rezumi.app), the open-source resume builder with a free plan. The plugin bundles nine skills and the Rezumi MCP server, so your agent can read and edit the resumes, cover letters, portfolio and job applications in your account.

## Skills

| Skill                     | What it does                                                                                            |
| ------------------------- | ------------------------------------------------------------------------------------------------------- |
| `resume-builder`          | Builds a new resume as Rezumi JSON, asking for every missing detail.                                    |
| `resume-content-guide`    | Decides what belongs on a resume for your situation, country and industry, and audits an existing one.  |
| `resume-bullet-writer`    | Turns duties into impact bullets, asking for real numbers or honest ranges.                             |
| `resume-tailor`           | Fits one resume to one job posting on a copy, with gap questions and an optional cover letter.          |
| `portfolio-builder`       | Builds and edits your portfolio website from your resume and your work, and publishes it when you say.  |
| `job-application-manager` | Tracks applications, stages, follow-ups and the resume version you sent, and drafts messages.           |
| `interview-prep`          | Builds a story bank, a company brief and likely questions for a specific interview, then debriefs it.   |
| `mock-interview`          | Plays the interviewer for a specific job and scores your answers with quotes.                           |
| `offer-negotiation`       | Decodes an offer, plans one counter, drafts the email and call script, and rehearses the call with you. |

The skills never invent employers, dates, numbers or results. They ask, label estimates as estimates, and show you every change before writing it to your account.

## MCP server

The plugin connects to `https://rezumi.app/mcp`. The first time a skill needs your data, your agent asks you to sign in to Rezumi and approve access; no API key is stored in the plugin. Without signing in, the skills still work on text you paste.

Account reads and writes go to Rezumi under its [privacy policy](https://rezumi.app/docs/legal/privacy-policy). Optional server-side AI tools send relevant document and job context to the selected AI provider after approval. Account features use existing entitlements; this plugin does not offer plan purchases or upgrades.

Self-hosting Rezumi? Install the skills on their own and connect your own server instead: `npx add-mcp <your-app-url>/mcp --name rezumi`.

## Install

Claude Code:

```sh
claude plugin install rezumi --marketplace alfariesh/rezumi
```

Codex:

```sh
codex plugin marketplace add alfariesh/rezumi
codex plugin add rezumi@rezumi
```

Then ask in plain language, for example "Tailor my resume to this job posting" or "Mock interview me for this role". Full guide: [Using agent skills](https://rezumi.app/docs/guides/using-agent-skills).

## License

MIT
