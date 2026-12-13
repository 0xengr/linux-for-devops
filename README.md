# Linux for DevOps

A 7-day, hands-on Linux course for developers who need to run real servers.

This is not a command dictionary. You will learn how Linux works, then use that model to deploy and troubleshoot a real Ubuntu server.

**Live book:** https://0xengr.github.io/linux-for-devops/

## Who this is for

- Backend developers moving toward DevOps.
- People who can write code but feel unsure on a Linux server.
- Learners who prefer short explanations, diagrams, and terminal practice.
- Anyone with an Ubuntu VM or an AWS EC2 instance.

## Who this is not for

- Kernel developers.
- People who want a complete Linux textbook.
- People who want to memorize commands without understanding them.

## The 7 days

1. Filesystem and directory hierarchy. **Live: [Day 1](https://0xengr.github.io/linux-for-devops/day-01.html)**
2. Users, groups, and permissions. **Live: [Day 2](https://0xengr.github.io/linux-for-devops/day-02.html)**
3. Processes and resource management.
4. systemd, services, and logging.
5. Linux networking and SSH.
6. Storage, packages, Bash, and security.
7. Production troubleshooting and the final project.

## Start here

1. Open the live book.
2. Read **Start here** and create one Ubuntu lab server.
3. Open the **[Day 1 overview](https://0xengr.github.io/linux-for-devops/day-01.html)**.
4. Read the three lessons. Try the lab before you open the solution.
5. Continue with the **[Day 2 overview](https://0xengr.github.io/linux-for-devops/day-02.html)** after Day 1.
6. Use the **[calendar builder](https://0xengr.github.io/linux-for-devops/calendar.html)** to choose your own start date and download a 7-day `.ics` file. It detects the visitor’s timezone automatically.
7. Ask a question in [GitHub Discussions](https://github.com/0xengr/linux-for-devops/discussions) if you get stuck.

## Run the book locally

The site is plain HTML, CSS, and JavaScript. There is no build step.

```bash
python3 -m http.server 8000 --directory docs
```

Then open `http://localhost:8000`.

## Repository layout

```text
docs/                  GitHub Pages site
  index.html           Course home
  start-here.html      EC2 and local VM setup
  calendar.html        Public 7-day calendar builder
  day-01.html          Day 1 overview
  day-02.html          Day 2 overview
  lessons/             Short lessons
  labs/                Terminal labs and challenges
  reference/           Printable cheat sheets and glossary
  assets/              Shared CSS, JavaScript, and Mermaid diagrams
  handbook.html        Compact handbook
MISSION.md             Why this course exists
RESOURCES.md           Trusted sources and communities
NOTES.md               Teaching notes
PROGRESS.md            What is built and what is next
learning-records/      What the learner has demonstrated
```

## Publishing

GitHub Pages publishes the `docs/` folder from the `main` branch. There is no GitHub Actions workflow, so the site works with a normal `repo` token.

## License

- Course text: [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/)
- Code examples and site code: [MIT](LICENSE)

You may share and adapt the course with attribution. If you change it, share it under the same license.
