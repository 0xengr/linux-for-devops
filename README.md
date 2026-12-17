# Linux for DevOps

A 7-day, hands-on Linux course for developers who need to run real servers.

This is not a command dictionary. You will learn how Linux works, then use that model to deploy and troubleshoot a real Ubuntu server.

**Live book:** https://0xengr.github.io/linux-for-devops/

## What is inside

- **21 short lessons** with clear diagrams and plain English.
- **7 terminal labs** with hidden solutions, checkpoints, and cleanup steps.
- **8 reference sheets** and a shared glossary.
- **A compact handbook** for quick review.
- **A calendar builder** that creates a 7-day `.ics` study plan in your timezone.
- **A final project:** deploy Node.js with systemd and Nginx, then fix five real failures.
- **Free and open:** no signup, no videos, and no paid plan.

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

1. [Filesystem and directory hierarchy](https://0xengr.github.io/linux-for-devops/day-01.html)
2. [Users, groups, and permissions](https://0xengr.github.io/linux-for-devops/day-02.html)
3. [Processes and resource management](https://0xengr.github.io/linux-for-devops/day-03.html)
4. [systemd, services, and logging](https://0xengr.github.io/linux-for-devops/day-04.html)
5. [Linux networking and SSH](https://0xengr.github.io/linux-for-devops/day-05.html)
6. [Storage, packages, Bash, and security](https://0xengr.github.io/linux-for-devops/day-06.html)
7. [Production troubleshooting and the final project](https://0xengr.github.io/linux-for-devops/day-07.html)

## Start here

1. Open the live book.
2. Read **Start here** and create one Ubuntu lab server.
3. Open the **[Day 1 overview](https://0xengr.github.io/linux-for-devops/day-01.html)**.
4. Read the three lessons. Try the lab before you open the solution.
5. Continue through the **[course home](https://0xengr.github.io/linux-for-devops/)** day by day, from Day 2 to Day 7.
6. Use the **[calendar builder](https://0xengr.github.io/linux-for-devops/calendar.html)** to choose your own start date and download a 7-day `.ics` file. It detects the visitor’s timezone automatically.
7. Finish with the **[final project](https://0xengr.github.io/linux-for-devops/labs/day-07-lab.html)**: deploy Node.js with Nginx, then fix five failures.
8. Ask a question in [GitHub Discussions](https://github.com/0xengr/linux-for-devops/discussions) if you get stuck.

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
  day-03.html          Day 3 overview
  day-04.html          Day 4 overview
  day-05.html          Day 5 overview
  day-06.html          Day 6 overview
  day-07.html          Day 7 overview and final project
  lessons/             Short lessons
  labs/                Terminal labs and challenges
  reference/           Printable cheat sheets and glossary
  assets/              Shared CSS, JavaScript, Mermaid diagrams, and social card
  handbook.html        Compact handbook
handbook.md            Markdown source for the handbook
RESOURCES.md           Trusted sources and communities
```

## Feedback and questions

Use [GitHub Discussions](https://github.com/0xengr/linux-for-devops/discussions) for lesson questions, corrections, and lab help. Do not paste private keys, passwords, or real server IP addresses.

## Publishing

GitHub Pages publishes the `docs/` folder from the `main` branch. There is no build step. The site is plain HTML, CSS, and JavaScript.

## License

- Course text: [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/)
- Code examples and site code: [MIT](LICENSE)

You may share and adapt the course with attribution. If you change it, share it under the same license.
