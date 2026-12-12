# Linux for DevOps Handbook

Version 0.1 — Day 1

The short version of the course. Use it before you open a search engine.

## Day 1: Filesystem and paths

### One tree

Linux has one root, `/`. Every file and directory is below it. A path is an address.

### Absolute vs relative

| Type | Starts with | Starts from | Reliable in scripts? |
|---|---|---|---|
| Absolute | `/` | Root | Yes |
| Relative | Anything else | Current directory | Only if the directory is fixed |

### Where things live

| Path | Use it for |
|---|---|
| `/etc` | Configuration |
| `/var` | Logs and changing data |
| `/home` | User files |
| `/root` | Admin user home |
| `/usr` | Programs and libraries |
| `/opt` | Add-on software |
| `/tmp` | Temporary files |
| `/dev` | Devices |
| `/proc` | Process and kernel information |
| `/sys` | Hardware and kernel information |
| `/run` | Runtime state |

### Daily commands

```bash
pwd                  # where am I?
ls -la               # what is here, including hidden files?
cd /var/log          # move to a directory
cd ..                # go up one level
realpath ./logs      # show the full absolute path
file /etc/hosts      # what type of file is this?
less /etc/hosts      # read a file one page at a time
```

### First troubleshooting questions

1. Which file is the program reading? Check its config in `/etc`.
2. What does the program say? Check its log in `/var/log`.
3. Where is the app? Check `/home` or `/opt`.
4. Is the path absolute? Services may not start where you think.

### Full lesson and lab

- Lesson 1: `docs/lessons/0001-reading-the-linux-map.html`
- Lab: `docs/labs/day-01-lab.html`
- Reference: `docs/reference/filesystem.html`

## Next sections

Days 2–7 will be added as the course is published.
