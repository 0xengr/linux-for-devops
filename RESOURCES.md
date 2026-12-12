# Linux for DevOps Resources

## Knowledge

- [Linux man-pages: `hier(7)`](https://man7.org/linux/man-pages/man7/hier.7.html)
  The filesystem hierarchy standard in plain text. Use for: what belongs in `/etc`, `/var`, `/usr`, `/opt`, and the other top-level directories.
- [Linux man-pages: `path_resolution(7)`](https://man7.org/linux/man-pages/man7/path_resolution.7.html)
  How the kernel turns a path into a file. Use for: absolute paths, relative paths, symlinks, and `.` / `..`.
- [Ubuntu Server documentation](https://documentation.ubuntu.com/server/)
  Official Ubuntu server guides. Use for: networking, storage, security, services, and package management on Ubuntu.
- [Red Hat Enterprise Linux documentation](https://docs.redhat.com/en/documentation/red_hat_enterprise_linux/)
  Official RHEL guides. Use for: Fedora and RHEL concepts such as SELinux, systemd, users, and storage.
- [systemd documentation](https://systemd.io/)
  Official systemd project pages and manuals. Use for: units, services, timers, and journald.
- [Nginx documentation](https://nginx.org/en/docs/)
  Official Nginx reference. Use for: reverse proxy, TLS, and web server configuration.
- [Node.js Learn](https://nodejs.org/en/learn)
  Official Node.js learning pages. Use for: running a Node.js app and understanding its process model.
- [GNU Bash manual](https://www.gnu.org/software/bash/manual/)
  Official Bash reference. Use for: variables, tests, loops, redirection, and exit codes.
- [Linux Foundation](https://www.linuxfoundation.org/)
  Neutral Linux learning material. Use for: conceptual gaps and course-neutral explanations.
- [Mermaid documentation](https://mermaid.js.org/intro/)
  Diagram syntax and theming. Use for: course diagrams, theme variables, and flowchart layout.

## Wisdom (Communities)

- [SadServers](https://sadservers.com/)
  Real Linux troubleshooting scenarios in a browser. Use for: practice after Day 1 and for Day 7 drills.
- [Unix & Linux Stack Exchange](https://unix.stackexchange.com/)
  High-signal Q&A with strong moderation. Use for: command behavior and edge cases.
- [Server Fault](https://serverfault.com/)
  Q&A for professional server administration. Use for: production symptoms and operations questions.
- [r/linuxadmin](https://www.reddit.com/r/linuxadmin/)
  Working system administrators. Use for: tool choices, war stories, and career context.
- [r/devops](https://www.reddit.com/r/devops/)
  DevOps practitioners. Use for: how Linux work connects to deployment, CI/CD, and cloud roles.
- [GitHub Discussions for this book](https://github.com/0xengr/linux-for-devops/discussions)
  Use for: questions about the lessons and labs, corrections, and public learner help.

## Gaps

- No single high-trust source yet for AWS-specific EC2 setup. The book will use the official AWS console flow and keep cloud details separate from Linux teaching.
- No source yet for deliberate failure injection. Day 7 will use safe, local lab failures and SadServers.
