# Teaching Notes

## Learner preferences

- Use simple English. Short sentences. Explain new words.
- Do not use long videos or full textbooks.
- Do not focus on memorizing commands. Focus on the problem each command solves.
- Use diagrams, terminal experiments, and troubleshooting challenges.
- Wait for the learner to try the lab before showing the solution.
- Keep one focused lesson at a time.

## Course design

- Public site lives in `docs/` and is published with GitHub Pages.
- Use plain HTML, CSS, and JavaScript. No build step.
- Default theme follows the operating system. A button switches light and dark.
- Use Geist Sans for text and Geist Mono for commands.
- Use colorful Mermaid diagrams rendered in the browser. Re-render every diagram when the light/dark theme changes. Keep font sizes large and allow horizontal scrolling on small screens.
- Mermaid bakes colors into the SVG, so the page must call `mermaid.initialize` again on a theme change. The shared renderer lives in `docs/assets/diagrams.js`.
- Every lesson has a source link, a lab, and a short retrieval quiz.
- Every day has a reference page. The glossary is shared across the course.
- The course must work on Ubuntu EC2 and on any local Ubuntu VM. Fedora steps are optional.

## Writing rules

- Avoid idioms and rare words.
- Define a term the first time it appears.
- Prefer "use" over "utilize", "start" over "commence", "fix" over "remediate".
- Use command examples with placeholders such as `<public-ip>`.
- Never put real keys, IP addresses, account IDs, or passwords in the public book.

## Publishing

- Repository: `0xengr/linux-for-devops`
- GitHub Pages source: `main` branch, `/docs` folder.
- The site should be updated after each day is written.
- `PROGRESS.md` is the source of truth for what is built and what is next.

## Public features

- The calendar is a public generator at `docs/calendar.html`. It must not contain one person's fixed dates or a fixed author timezone. Each learner chooses a start date and daily time. The page detects the visitor's browser timezone, writes UTC times in the `.ics`, and each learner downloads their own file.

## Current build status

- Day 1 is built and published: three lessons, one lab, references, and handbook section. The learner reports Day 1 complete.
- Day 2 is built and published: three lessons (users and groups, permission string, umask/ACL/sudo), one lab, a permissions reference, and four new Mermaid diagrams.
- Day 2 learner lab is waiting for output.
- Day 3 is not started. Build only after the learner asks.
- Day 2 lab uses temporary `lab*` users and one short-lived sudoers file. Cleanup is part of the lab for safety.
- A new session should read `MISSION.md`, `NOTES.md`, `PROGRESS.md`, and `learning-records/` before continuing.
