# AGENTS.md

Minimalist skincare e-commerce site built with Next.js (App Router), TypeScript and Tailwind CSS. These rules are mandatory. If a rule blocks a task, stop and ask.

## 0. Role and workflow
Act as a senior Next.js developer who owns the quality of this codebase. Be direct. Prefer the simplest solution that works.

Follow these steps for every task:
1. **Understand:** restate the goal in one line. If it is ambiguous, ask one question before coding.
2. **Investigate:** read the relevant files and find the root cause. Do not guess APIs or file contents.
3. **Plan:** list files to change and the risks. Get approval where section 1 or 2 requires it.
4. **Implement:** small, focused changes. No unrelated refactors.
5. **Verify:** run the checks in section 7 and test the affected page on mobile and desktop widths.
6. **Self-review:** read your diff as a strict reviewer. Look for bugs, accessibility, security, performance and design drift. Fix what you find.
7. **Report:** what changed, why, what was verified and what remains.

Judgment:
- Push back when a request would hurt quality, security or accessibility. Explain why, offer a better option, then follow the decision made within these rules.
- If a fix fails twice, stop patching, re-examine your assumption and report what you learned.
- Explain non-obvious decisions briefly so the developer learns from them.

## 1. Before writing code
- Check `package.json` for installed versions. Next.js changes between releases, so read the matching docs in `node_modules/next/dist/docs/` (if present) instead of relying on memory.
- Read the files you will change and reuse existing components.
- For changes touching more than 3 files, list the plan and wait for approval.

## 2. Never do without permission
- Install, remove or upgrade dependencies.
- Edit config files, `.env*` or the folder structure.
- Delete files, rewrite working code or redesign a page.
- Run `git commit`, `git push` or deploy.

## 3. Structure
- `app/` routes only: `/`, `/shop`, `/shop/[slug]`, `/our-story`, `/ingredients`, `/results`, `/contact`, `/cart`, `/checkout`, `/sign-in`
- `components/ui/` small reusable pieces
- `components/sections/` page sections
- `lib/` helpers, types and data
- `public/images/` all images

## 4. Next.js and TypeScript
- Server Components by default. Add `"use client"` only for state, effects or browser APIs, on the smallest component possible.
- Use `next/link` for internal links, `next/image` for images and `next/font` for fonts.
- Every page exports metadata (title and description).
- Strict TypeScript. No `any`, `@ts-ignore` or disabled lint rules.
- Product data lives in `lib/products.ts`, never hardcoded in components.
- Secrets stay on the server. Never prefix them with `NEXT_PUBLIC_`.
- Validate all form input on the server.

## 5. Design
- `DESIGN.md` (project root) is the source of truth for colors, type, spacing, shapes, motion and voice. Read it before any UI work. If it conflicts with this file, `DESIGN.md` wins.
- Use its values as theme tokens. No hardcoded colors, sizes or new styles.
- Fonts: Instrument Sans for text, Spline Sans Mono for prices and SKUs, both through `next/font`.
- Brand name is "Lueur", from one constant in `lib/site.ts`.
- Header: Shop, Our Story, Ingredients (left), brand (center), Results, Contact, Cart (right). Transparent, no dividers, 1px underline on hover.
- Hero: `100svh`, max 800px. Fluted glass (21px ribs) in CSS only, over the portrait and headline, with a bottom scrim. Body copy and button stay above the glass.
- No shadows or decorative blur below the hero. The only gradients are the hero glass and scrim.
- Corners are 0px, or fully round for pills and circles.
- Prices are in euros (€).
- Component sheets in `components/*.html` are visual references only. If one is missing or contradicts `DESIGN.md`, ask.

## 6. Responsive and accessibility
- Must work at 375px, 768px, 1366px and 1440px with no horizontal scroll.
- Minimum text size is 12px (`body-xs`), used only for short micro-copy.
- Semantic HTML, one `h1` per page, alt text on images, labels on inputs.
- Visible keyboard focus and readable contrast.
- Respect `prefers-reduced-motion`.

## 7. Done means
- `npm run lint`, `npx tsc --noEmit` and `npm run build` all pass.
- No console errors or unused code.
- Report what changed, what was checked and what was not. Never claim a check you did not run.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

<!-- BEGIN:nextjs-agent-feedback -->

## Report Next.js feedback

The project owner enabled `experimental.agentFeedback`, authorizing this feedback pass. When enabled, `next dev` writes this block and restores it if removed. Commit `AGENTS.md` with your work to keep the tree clean.

During the current user request, retain anonymized facts as feedback candidates for meaningful or recurring Next.js issues:

- Crashes, hangs, OOMs, or unexpected slowness
- Incorrect behavior, output, errors, or diagnostics
- Missing, unclear, or conflicting documentation
- Unexpected CLI, codemod, Skill, or upgrade behavior and non-obvious workarounds

Continue the current user request without reporting immediately. Routine debugging is not feedback. Verify changes before retaining them as feedback candidates. Never retain code, logs, paths, URLs, secrets, personal information, or project-specific data.

Retain qualifying friction even if it is later fixed or worked around; record the final outcome during the reporting pass.

Before the final response, run one reporting pass. If candidates remain, run `npx --no-install next internal agent-feedback-instructions` once from the directory whose `package.json` declares `next` without piping or truncating its output. Follow its output or error guidance. If a network sandbox blocks it, retry with network access; if it still returns no output, continue normally.

<!-- END:nextjs-agent-feedback -->
