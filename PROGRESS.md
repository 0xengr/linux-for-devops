# Course Progress

Last updated: 2026-12-13

## Current status

- **Day 1:** built and published. Three lessons and one lab. Learner reports Day 1 complete.
- **Day 1 learner lab:** marked complete by learner report. The lab output was not shared, so weak spots are checked again through the Day 2 lab.
- **Day 2:** built and published. Three lessons, one lab, a permissions reference, and four new Mermaid diagrams.
- **Day 2 learner lab:** waiting for the learner.
- **Day 3:** not started. Build only after the learner asks.
- **GitHub Pages:** verified on 2026-12-13. Day 2 page, three lessons, lab, permissions reference, handbook, glossary, and sitemap all return 200. Mermaid renders on the live lesson page with no console errors.
- **Diagrams:** Day 2 adds identity map, permission bits, permission check flow, and access layers. All re-render for light and dark themes.
- **Calendar:** now links Day 1 and Day 2. Days 3–7 still link to the course home until published.

## Lesson status

| Day | Lesson | File | Published | Learner status |
|---|---|---|---|---|
| 1 | Read the Linux map | `docs/lessons/0001-reading-the-linux-map.html` | Yes | Complete (reported) |
| 1 | Inside a file: inodes and links | `docs/lessons/0002-inodes-and-links.html` | Yes | Complete (reported) |
| 1 | Mounts and virtual filesystems | `docs/lessons/0003-mounts-and-virtual-filesystems.html` | Yes | Complete (reported) |
| 2 | Users and groups: who is this process? | `docs/lessons/0004-users-and-groups.html` | Yes | Not started |
| 2 | Read the permission string | `docs/lessons/0005-read-permissions.html` | Yes | Not started |
| 2 | umask, ACLs, and sudo | `docs/lessons/0006-umask-acl-and-sudo.html` | Yes | Not started |
| 3 | Processes and resource management | — | No | Not started |
| 4 | systemd, services, and logging | — | No | Not started |
| 5 | Networking and SSH | — | No | Not started |
| 6 | Storage, packages, Bash, and security | — | No | Not started |
| 7 | Troubleshooting and final project | — | No | Not started |

## Day 1 lab

- File: `docs/labs/day-01-lab.html`
- Covers: paths, hard links, symbolic links, mounts, virtual files.
- Status: learner reports complete. Output not reviewed.
- Check: if Day 2 lab shows gaps in paths or directory access, return to Day 1 Lesson 1 and Lesson 2.

## Day 2 lab

- File: `docs/labs/day-02-lab.html`
- Covers: UID/GID, users and groups, `usermod -aG`, shared directory with setgid, umask, ACLs, one narrow sudo rule, sticky and setuid bits.
- Safety: creates only `labdeploy`, `labalice`, `labapp`, `/srv/lab-shop`, and `/etc/sudoers.d/lab-alice`. Cleanup removes all of them.
- Status: awaiting learner output.
- Next: check the output for these four points:
  1. Can the learner explain why Alice cannot write after `chmod 2750`?
  2. Can the learner explain why the ACL works while the group write bit is missing?
  3. Can the learner read the `s` in `drwxrwsr-x`?
  4. Can the learner explain why the sudo rule allows `id` but not `whoami`?

## Next action

1. The learner runs the Day 2 lab.
2. Check the output for the four points above.
3. Mark Day 2 complete and write a learning record if the learner demonstrates the model.
4. Build Day 3 only when the learner asks. Do not build it automatically.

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
- Day 2 page: https://0xengr.github.io/linux-for-devops/day-02.html
- Discussions: https://github.com/0xengr/linux-for-devops/discussions
