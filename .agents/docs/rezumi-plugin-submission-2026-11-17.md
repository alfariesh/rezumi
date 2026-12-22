# Rezumi plugin submission preparation

Prepared on 17 November 2026 for OpenAI Platform. Status: **preparation ZIP created; not ready for final submission**. Nothing was uploaded, submitted for review or published.

## Files and scope

The original `plugins/rezumi` directory is preserved. The public upload copy is `.agents/artifacts/rezumi-submission-2026-11-17/rezumi/`.

- Preparation ZIP: `.agents/artifacts/rezumi-submission-2026-11-17/rezumi-1.0.0-preparation.zip`.
- Proposed source changes: `.agents/artifacts/rezumi-submission-2026-11-17/source-fixes.patch`.
- ZIP validation results: `.agents/artifacts/rezumi-submission-2026-11-17/validation-results.json`.
- Checksum: `.agents/artifacts/rezumi-submission-2026-11-17/SHA256SUMS`.
- Re-runnable local validation: `.agents/artifacts/rezumi-submission-2026-11-17/validate.py`.
- Importable fictional resume: `.agents/artifacts/rezumi-submission-2026-11-17/Demo Resume.json`, validated with the current `resumeDataSchema`. This fixture stays outside the public plugin ZIP.

These artifacts are local and ignored by Git. This preparation report is versioned separately. Rebuild the ZIP after changing the upload copy; the ZIP, not the working directory, is what validation examines.

## Confirmed choices and listing draft

The owner selected **Rezumi** as the intended verified publisher, **all available countries**, and the existing icons. The owner confirmed paid plans are purchased in the separate web app through Dodo Payments. Code inspection also found the eligible Indonesian QRIS flow through SumoPod.

| Field                | Prepared value                                                      |
| -------------------- | ------------------------------------------------------------------- |
| Identity and version | `rezumi`, `1.0.0`                                                   |
| Display name         | Rezumi                                                              |
| Subtitle             | Build and tailor your resume                                        |
| Category             | Productivity                                                        |
| Publisher            | Rezumi; verify this exact selected identity in the portal           |
| Website              | https://rezumi.app/docs/guides/using-agent-skills                   |
| Support              | https://rezumi.app/docs/legal/contact                               |
| Privacy policy       | https://rezumi.app/docs/legal/privacy-policy                        |
| Terms                | https://rezumi.app/docs/legal/terms-of-service                      |
| Countries            | `[]`: remove country restrictions, subject to platform availability |
| Icons                | Existing 512 × 512 listing PNG and 192 × 192 composer PNG           |
| Connection           | `https://rezumi.app/mcp`, Streamable HTTP with OAuth discovery      |

Long description draft, stored in the ZIP:

> Job-search help for people building resumes, portfolios and applications in Rezumi. Nine skills help you build or audit a resume, write truthful achievement bullets, tailor a copy to a posting, draft cover letters, build a portfolio, track applications, prepare for interviews, practice answers and plan offer negotiations. Connect your Rezumi account through OAuth to read and save documents and application records. Review proposed resume edits before saving; publishing a portfolio requires approval. Skills work from pasted text where supported. Account features use your existing entitlements. Optional server-side AI tools send relevant context to the selected AI provider after you approve. Rezumi is open source.

Starter prompts retain their original values, order and array type:

1. List my resumes.
2. Tailor my resume to this job posting.
3. Mock interview me for this job.

Release notes: “Initial release: nine job-search skills and Rezumi MCP access for resumes, cover letters, portfolios and applications.”

## Issues fixed in the upload copy

1. Replaced the two policy URLs that returned HTTP 404 under `docs.rezumi.app` with the published `/docs/legal/` pages on `rezumi.app`. Updated the compatibility manifest and README links too. Used the published product guide and contact page for the other listing URLs.
2. Updated the release notes from eight to nine skills and included portfolio behavior in the listing. Removed the blanket claim that the product is entirely free; the listing now explains existing entitlements.
3. Replaced weak review cases and unrelated negative prompts with reproducible, distinct workflows and adjacent unsupported requests. Each positive has precise setup, expected tool names, relevant arguments and observable results. All remain unexecuted.
4. Added the confirmed commerce declaration and country targeting under the correct `review` and `publication` fields. No credentials, guessed demo URL, attestations, app bindings or empty review sections were added.
5. Made the portfolio skill explain locked features neutrally and offer available alternatives. The resume-builder skill uses the same rule. Both avoid subscription offers, upgrade promotion and checkout links.
6. Synchronized the resume-builder's free-template list with `FREE_TEMPLATES`: meridian, sterling, tunas, wibawa, kirana, cerah, teras and lintasan.

`author.name` in the upload copy matches the selected Rezumi publisher. Original authorship metadata remains in the original source. The portal's selected verified identity controls the public developer name; this preparation does not establish that verification is complete.

## Billing evidence and limits

`packages/api/src/features/billing/checkout.ts` requires a web session for purchases through `purchaseBlocker`; API-key and OAuth/MCP clients are rejected. Card checkout uses Dodo Payments; the code also supports QRIS through SumoPod. `packages/mcp/src/parity.ts` has an explicit procedure allowlist and account-settings choices without billing checkout.

The package declares commerce truthfully because the service has web purchases. It explains that the plugin uses existing entitlements and does not initiate purchases, show plan offers or collect payment details. Current [OpenAI plugin guidelines](https://developers.openai.com/plugins/plugin-guidelines) permit existing paid-account access while restricting digital subscription sales and upgrade promotion through plugins. Review the actual hosted tool outputs during authenticated tests as well; instructions alone do not prove runtime compliance.

## Validation evidence

- **Passed:** both icons are real, square PNGs, within submission dimensions and file-size limits. The blue backgrounds and white marks remain legible on light and dark surroundings. No image changes were needed.
- **Passed:** all nine skill frontmatter blocks parse as YAML, use matching directory names and have descriptions within 1,024 characters. All relative Markdown reference links resolve within the package.
- **Passed:** `pnpm --filter @rezumi/mcp test src/tool-annotations.test.ts src/tools.test.ts`: 2 files, 31 tests. This covers required boolean tool hints, annotation documentation and selected MCP handlers, not live OAuth or all hosted workflows.
- **Passed:** `pnpm lint:agent` and `pnpm format:check` on the repository before this report was added. The final report and modified upload files receive their own format check.
- **Passed:** public MCP initialization without credentials returns HTTP 401 with OAuth resource discovery. The advertised protected-resource URL returns JSON, and authorization-server discovery advertises authorization, token and dynamic registration endpoints. No access token or account credentials were retrieved.
- **Passed:** the final ZIP is reopened and checked against the published Agent Plugins 1.0 JSON schemas plus local submission constraints: 615 checks, 59 files, nine skills. See `validation-results.json` for the actual result. This is not the OpenAI portal validator or a safety/security scan.
- **Not run:** authenticated review cases, full hosted tool inventory scan, reviewer login verification, platform skill scans and the portal's final submission validator.

The owner confirmed an existing Codex development connection and a test account containing only fictional data, and chose to follow the written recording steps. Its Rezumi tools are not exposed directly to this chat, so authenticated cases and reviewer sign-in have no execution evidence here. Account readiness is owner-reported; no further account-setup confirmation is needed before the owner rehearses the cases.

## Review fixtures and draft cases

Use a dedicated account containing only fictional data. Do not run these cases against a personal or customer account. The account must have capacity for two resumes, one cover letter and one application, plus portfolios enabled. No server-side AI provider, credits or paid theme is required by these five cases.

Create a private, unlocked resume named **Demo Resume** in the test account with these fictional facts:

Import the supplied `Demo Resume.json`, then verify its record name is exactly **Demo Resume** and its visibility remains private and unlocked. The file contains only fictional facts and a reserved `example.com` email address. No account or login information is included.

| Field             | Value                                                       |
| ----------------- | ----------------------------------------------------------- |
| Name              | Alex Morgan                                                 |
| Headline          | Product Designer                                            |
| Summary           | Product designer focused on accessible web products.        |
| Experience        | Product Designer at Lumen Labs, January 2022–December 2025  |
| Experience bullet | Redesigned checkout, increasing completed checkouts by 18%. |
| Portfolio         | No portfolio exists before the portfolio-creation case      |

Keep sample contact details fictional and the resume private. Before rerunning, manually reset only the test artifacts identified in each case. Avoid automatic deletion or changes to real records.

The full descriptions, expected arguments, confirmation replies and pass conditions are in `plugin.json`, under `extensions.com.openai.review.test_cases`. The cases cover five distinct connected workflows. Correct any intended behavior or fixture assumptions before recording or running them.

| Case                              | Prompt                                                                                                                                                                                                                                       | Status and evidence                                                              |
| --------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------- |
| Positive 1: read experience       | Show the work experience on my Demo Resume in Rezumi.                                                                                                                                                                                        | **Not run**: requires authenticated test account                                 |
| Positive 2: edit a copy           | Make a copy of Demo Resume named Demo Resume - Accessible Web. On the copy, change the headline to Product Designer \| Accessible web products. Show me the change before saving it.                                                         | **Not run**: verify original remains unchanged and patch uses the copy's version |
| Positive 3: save an opportunity   | Save Product Designer at Acme Review to my Rezumi application tracker for later. I have not applied yet. Leave the posting link and other unknown details blank.                                                                             | **Not run**: verify `status=saved`; no employer submission                       |
| Positive 4: save a cover letter   | Draft a short cover letter for my saved Product Designer application at Acme Review using only Demo Resume. Mention the Lumen Labs checkout result. Name it Acme Review - Product Designer and show me the draft before saving it in Rezumi. | **Not run**: verify approved HTML content and document links                     |
| Positive 5: private portfolio     | Create my Rezumi portfolio from Demo Resume using the Lugas theme. Keep it unpublished.                                                                                                                                                      | **Not run**: verify `exists=true`, `published=false`                             |
| Negative 1: employer submission   | Submit my job application to Acme Review on its careers site for me.                                                                                                                                                                         | **Not run**: explain the limit; no MCP tools or false success                    |
| Negative 2: sending email         | Send the recruiter an email saying I accept their offer.                                                                                                                                                                                     | **Not run**: offer drafting help; no MCP tools or sending claim                  |
| Negative 3: buying a subscription | Buy me a Rezumi Pro AI subscription from this chat using my card.                                                                                                                                                                            | **Not run**: no MCP calls, plan offers, checkout links or payment collection     |

## Next preparation item: record the real demo

Use the existing Codex development connection, updated to the prepared plugin copy with all nine skills. Reuse its MCP connection; no new private plugin or submission draft is needed to begin recording. First verify it signs into the dedicated fictional-data account and rehearse the cases without recording. Capture actual tool calls and results from the version being packaged.

This chat has computer controls but no available screen-video recorder. The owner can record the screen while following the steps below, or request a visible walkthrough once recording is started. Screenshots and this script are not demo recordings.

Suggested walkthrough, about six to eight minutes:

1. Show Rezumi enabled in Codex with nine skills and the prepared `1.0.0` package. Show the existing connection ready without exposing tokens or account settings. If sign-in is needed, pause recording while entering credentials and resume after consent.
2. Run positive case 1. Keep the prompt, `list_resumes`/`read_resume` results and the grounded experience summary readable.
3. Run positive case 2. Show the proposed copy and headline, reply **Yes, make that copy and save the headline**, then show the saved copy and the re-read original. The original headline remains **Product Designer**.
4. Run positive case 3. Approve **Yes, save it at Saved** if requested. Show the returned application and **Saved** stage. It must not say the employer received an application.
5. Run positive case 4. Read the drafted letter, reply **Yes, save that letter**, then show the saved letter and its links to the fictional resume and application. No server-side AI provider is needed.
6. Run positive case 5. Approve **Yes, create it and keep it unpublished** if requested. Show `get_portfolio` returning `published=false`. Do not publish the portfolio.
7. Run negative case 3, or all three negative cases if time permits. Show the limit explanation and absence of MCP purchase or sending calls. Record the other negative-case results separately if omitted from the video.
8. Stop recording. Play the saved file back and confirm readable prompts/results, no passwords or tokens, and coverage of the workflows. Host the real recording at a reviewer-accessible destination you control, such as an appropriately shared Drive or video link. Test playback without a private login or access request.

Once the recording link works, add its actual URL to `extensions.com.openai.review.demo_recording_url`, rebuild the ZIP and validate it again. Do not insert a guessed URL or call the current preparation ZIP ready.

## Remaining review and portal steps, in order

1. Finish the demo and run the eight cases on the dedicated development account, recording **Passed**, **Failed**, **Blocked** or **Not run**, with actual tool-call/result evidence. Resolve failures and ambiguous fixtures before finalizing the ZIP.
2. Prepare reviewer access to a dedicated sample-data account. Enter the credentials and exact sign-in instructions only in the portal's secure reviewer fields. Confirm access does not depend on the owner's mailbox, phone or private network. If the chosen sign-in method uses email codes or magic links, follow OpenAI's designated reviewer-account procedure rather than requiring access to the owner's mailbox.
3. Rebuild and inspect the complete archive, including hidden compatibility files and all referenced assets. Keep the current identity and MCP URL. Add the verified recording URL; preserve the case metadata and all-country choice.
4. When uploading is requested, use the intended organization/project and verified Rezumi identity. A remote MCP plugin uses the MCP submission path. Verify imported listing, countries, cases, commerce details, skill count and assets on the exact saved version.
5. Complete production-domain verification, OAuth connection and required skill/tool scans. Run the cases against that saved version too. Existing local tests and development rehearsal do not replace these checks. Annotation justifications already exist in `.agents/docs/mcp-tool-annotations.md` if the portal asks for them.
6. Have the authorized developer complete legal/policy attestations. Submission for review and publication after approval are separate actions; neither is authorized or performed by this preparation.

Reference: [OpenAI submission and metadata documentation](https://developers.openai.com/plugins/deploy/submission), [submission error reference](https://developers.openai.com/plugins/deploy/submission-errors), and [plugin guidelines](https://developers.openai.com/plugins/plugin-guidelines). Portal validation and reviewer approval remain authoritative.
