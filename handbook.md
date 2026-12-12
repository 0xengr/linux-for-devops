# Linux for DevOps Handbook

Version 0.2 — Day 1 complete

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

### Inodes and links

An inode is the filesystem record behind a file name. A directory maps names to inode numbers.

| Type | Shares an inode? | Can cross filesystems? | If the target is deleted |
|---|---|---|---|
| Hard link | Yes | No | Other names still work |
| Symbolic link | No | Yes | The link becomes broken |

```bash
ls -li file.txt          # inode number and link count
stat file.txt            # full metadata
ln original.txt hard.txt # hard link
ln -s target link        # symbolic link
readlink link            # show the symlink target
```

### Mounts and space

A mount point is a directory where another filesystem is attached. Linux can have many filesystems in one tree.

```bash
findmnt -T /var/log     # filesystem that holds this path
findmnt /               # mount tree for /
df -h /var              # space on the filesystem
df -i /                 # inode use
du -sh /var/log         # space used by a directory tree
cat /proc/mounts        # raw mount table
```

`df` asks the filesystem. `du` walks visible files. They can disagree because of deleted open files or permission errors.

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

### Full lessons and lab

- Day 1 overview: `docs/day-01.html`
- Lesson 1: `docs/lessons/0001-reading-the-linux-map.html`
- Lesson 2: `docs/lessons/0002-inodes-and-links.html`
- Lesson 3: `docs/lessons/0003-mounts-and-virtual-filesystems.html`
- Lab: `docs/labs/day-01-lab.html`
- Reference: `docs/reference/filesystem.html`

## Next sections

Days 2–7 will be added as the course is published.
