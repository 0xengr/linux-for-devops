# Course Progress

Last updated: 2026-12-12

## Current status

- **Day 1:** built and published. Three lessons and one lab.
- **Day 1 learner lab:** waiting for the learner’s output.
- **Day 2:** not started. Build only after the learner asks.
- **Diagrams:** switched from inline SVG to colorful Mermaid diagrams that re-render for light and dark themes.
- **Calendar:** added a public calendar builder at `docs/calendar.html`. Anyone can choose a start date and daily time, then download a 7-day `.ics` file. The builder detects the visitor's browser timezone and writes UTC times, so it works for learners in India, the US, Europe, and other regions. The old fixed-date ICS was removed.

## Lesson status

| Day | Lesson | File | Published | Learner status |
|---|---|---|---|---|
| 1 | Read the Linux map | `docs/lessons/0001-reading-the-linux-map.html` | Yes | Not marked |
| 1 | Inside a file: inodes and links | `docs/lessons/0002-inodes-and-links.html` | Yes | Not marked |
| 1 | Mounts and virtual filesystems | `docs/lessons/0003-mounts-and-virtual-filesystems.html` | Yes | Not marked |
| 2 | Users, groups, and permissions | — | No | Not started |
| 3 | Processes and resource management | — | No | Not started |
| 4 | systemd, services, and logging | — | No | Not started |
| 5 | Networking and SSH | — | No | Not started |
| 6 | Storage, packages, Bash, and security | — | No | Not started |
| 7 | Troubleshooting and final project | — | No | Not started |

## Day 1 lab

- File: `docs/labs/day-01-lab.html`
- Covers: paths, hard links, symbolic links, mounts, virtual files.
- Status: awaiting learner output.
- Next: check the learner’s commands and answers, then mark Day 1 complete.

## Next action

1. The learner runs the Day 1 lab.
2. Check the output for gaps.
3. If Day 1 is complete, build Day 2 when the learner asks.
4. Do not build Day 2 automatically.

## How a new session should resume

Read these files before teaching:

1. `MISSION.md` — the goal and constraints.
2. `NOTES.md` — teaching preferences and writing rules.
3. `PROGRESS.md` — what is built and what is next.
4. `learning-records/` — what the learner has demonstrated.
5. `git log --oneline` — recent changes.

Do not assume the new session can see an old chat. The files are the memory.

## Site

- Live: https://0xengr.github.io/linux-for-devops/
- Repo: https://github.com/0xengr/linux-for-devops
- Pages source: `main` branch, `/docs` folder.
- Discussions: https://github.com/0xengr/linux-for-devops/discussions
