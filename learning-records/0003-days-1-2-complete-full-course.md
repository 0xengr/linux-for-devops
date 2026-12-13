# Day 1 and Day 2 complete; the full course is now published

The learner reports Day 1 and Day 2 complete and asks for Days 3–7. No lab transcript was shared for either day, so this is a self-report, not verified output. The request also shows the learner wants the whole path built now: processes, services, networking, storage, and the final deployment.

**Implications:** Days 3–7 are built as one connected arc, not five separate topics. Day 3 re-checks process state and evidence, Day 4 turns a script into a service, Day 5 connects that service to a port, Day 6 covers the disk and package work behind it, and Day 7 uses all of it in the Node + Nginx final project.

The best proof of Day 2 is now the Day 4 service lab: the learner must create a service user, set file modes, read `journalctl`, and fix a permission failure. The best proof of the whole course is the Day 7 final project: deploy, then diagnose five failures without guessing.

**Next check:** when the learner shares Day 3 output, look for three things:

1. Can they explain PID, PPID, and process state `D`?
2. Can they explain why `SIGTERM` comes before `SIGKILL`?
3. Can they explain why `available` memory matters more than `free`?

Do not re-teach Days 1–2 unless a later lab shows a gap. Use the lab evidence, not another quiz.
