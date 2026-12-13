# Course Progress

Last updated: 2026-12-13

## Current status

- **Days 1–2:** built and published. The learner reports both days complete.
- **Days 3–7:** built and published on 2026-12-13. Fifteen new lessons, five labs, five references, and sixteen new Mermaid diagrams.
- **Course:** all seven days and all 21 lessons now exist in `docs/`. The book is complete.
- **Learner labs:** Day 1 and Day 2 are reported complete without a shared transcript. Days 3–7 are waiting for the learner.
- **GitHub Pages:** verified on 2026-12-13 after the Day 3–7 publish. The home page, all seven day pages, all new lessons, all new labs, all new references, the handbook, and the sitemap return 200. The live Day 7 lesson renders both Mermaid diagrams with no console errors. The live calendar file contains Day 3 through Day 7 links.
- **Calendar:** now links Day 1 through Day 7.
- **Diagrams:** Day 3 adds process tree, signal path, and memory layers. Day 4 adds service lifecycle, systemd model, log pipeline, and timer cycle. Day 5 adds network path, TCP states, and SSH tunnel. Day 6 adds storage stack, package flow, and security layers. Day 7 adds troubleshooting layers, evidence loop, and deploy stack. All re-render for light and dark themes.

## Lesson status

| Day | Lesson | File | Published | Learner status |
|---|---|---|---|---|
| 1 | Read the Linux map | `docs/lessons/0001-reading-the-linux-map.html` | Yes | Complete (reported) |
| 1 | Inside a file: inodes and links | `docs/lessons/0002-inodes-and-links.html` | Yes | Complete (reported) |
| 1 | Mounts and virtual filesystems | `docs/lessons/0003-mounts-and-virtual-filesystems.html` | Yes | Complete (reported) |
| 2 | Users and groups: who is this process? | `docs/lessons/0004-users-and-groups.html` | Yes | Complete (reported) |
| 2 | Read the permission string | `docs/lessons/0005-read-permissions.html` | Yes | Complete (reported) |
| 2 | umask, ACLs, and sudo | `docs/lessons/0006-umask-acl-and-sudo.html` | Yes | Complete (reported) |
| 3 | Processes and PIDs | `docs/lessons/0007-processes-and-pids.html` | Yes | Not started |
| 3 | Signals and jobs | `docs/lessons/0008-signals-and-jobs.html` | Yes | Not started |
| 3 | CPU, memory, and load | `docs/lessons/0009-cpu-memory-and-load.html` | Yes | Not started |
| 4 | systemd units and services | `docs/lessons/0010-systemd-units.html` | Yes | Not started |
| 4 | Write your first service | `docs/lessons/0011-write-a-service.html` | Yes | Not started |
| 4 | Logs and timers | `docs/lessons/0012-logs-and-timers.html` | Yes | Not started |
| 5 | IP, routes, and DNS | `docs/lessons/0013-ip-routes-and-dns.html` | Yes | Not started |
| 5 | Ports, sockets, and firewalls | `docs/lessons/0014-ports-and-firewalls.html` | Yes | Not started |
| 5 | SSH keys and tunnels | `docs/lessons/0015-ssh-keys-and-tunnels.html` | Yes | Not started |
| 6 | Disks, mounts, and space | `docs/lessons/0016-disks-mounts-and-space.html` | Yes | Not started |
| 6 | Packages and operator Bash | `docs/lessons/0017-packages-and-bash.html` | Yes | Not started |
| 6 | Server security basics | `docs/lessons/0018-server-security-basics.html` | Yes | Not started |
| 7 | Troubleshooting with evidence | `docs/lessons/0019-troubleshooting-with-evidence.html` | Yes | Not started |
| 7 | Deploy Node.js with systemd and Nginx | `docs/lessons/0020-deploy-node-with-nginx.html` | Yes | Not started |
| 7 | A production runbook | `docs/lessons/0021-production-runbook.html` | Yes | Not started |

## Labs

| Day | File | Covers | Status |
|---|---|---|---|
| 1 | `docs/labs/day-01-lab.html` | Paths, hard links, symlinks, mounts, virtual files. | Complete (reported) |
| 2 | `docs/labs/day-02-lab.html` | UID/GID, groups, setgid, umask, ACL, narrow sudo. | Complete (reported) |
| 3 | `docs/labs/day-03-lab.html` | Process tree, jobs, CPU load, SIGTERM vs SIGKILL, memory evidence. | Awaiting learner |
| 4 | `docs/labs/day-04-lab.html` | Service user, unit, journal, broken ExecStart, restart, timer. | Awaiting learner |
| 5 | `docs/labs/day-05-lab.html` | Interfaces, DNS, local server, sockets, SSH key, tunnel, ufw. | Awaiting learner |
| 6 | `docs/labs/day-06-lab.html` | Loopback disk, fstab, full disk, packages, Bash script, audit. | Awaiting learner |
| 7 | `docs/labs/day-07-lab.html` | Deploy Node + Nginx, then five failures: permissions, unit, port, proxy, firewall. | Awaiting learner |

## Day 2 check

Day 2 is marked complete by learner report. If output is ever shared, check these four points:

1. Can the learner explain why Alice cannot write after `chmod 2750`?
2. Can the learner explain why the ACL works while the group write bit is missing?
3. Can the learner read the `s` in `drwxrwsr-x`?
4. Can the learner explain why the sudo rule allows `id` but not `whoami`?

## Day 3–7 design notes

- Day 3 uses only short-lived processes. No system files change.
- Day 4 uses `labapp`, `/srv/lab-app`, `/etc/lab-app.env`, and three `lab-*` units. Cleanup is part of the lab.
- Day 5 keeps the test server on `127.0.0.1:8080`, uses a temporary SSH key, and turns `ufw` off at the end.
- Day 6 uses a 512 MB file-backed loop device at `/mnt/lab-disk`, adds one `nofail` fstab line, and removes both in cleanup.
- Day 7 deploys `shop`, `deploy`, `/srv/shop`, `/etc/shop.env`, and `/etc/nginx/sites-available/shop`. It requires port 80 in the security group.
- Every lab has hidden solutions and a cleanup section. Safety callouts name the risky step before it appears.

## Next action

1. The learner starts Day 3 with Lesson 1, then runs the Day 3 lab.
2. Review the lab output for these points:
   - Can the learner explain PID, PPID, and state `D`?
   - Can the learner explain why `SIGTERM` is tried before `SIGKILL`?
   - Can the learner explain why `available` memory matters more than `free`?
3. Mark Day 3 complete and write a learning record if the model is clear.
4. Continue Day 4 only when the learner asks. Do not teach ahead automatically.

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
- Day 7 page: https://0xengr.github.io/linux-for-devops/day-07.html
- Final lab: https://0xengr.github.io/linux-for-devops/labs/day-07-lab.html
- Discussions: https://github.com/0xengr/linux-for-devops/discussions
