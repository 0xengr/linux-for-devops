# Linux for DevOps Handbook

Version 0.3 — Day 2 complete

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

## Day 2: Users and permissions

### Identity

Every process runs as a UID and belongs to groups. The kernel checks numbers, not names. `root` is UID `0` and bypasses normal checks.

| Question | Command |
|---|---|
| Who am I, as numbers? | `id` |
| What is my UID? | `id -u` |
| What are all my groups? | `id -Gn` |
| Read an account | `getent passwd <user>` |
| Read a group | `getent group <group>` |

`/etc/passwd` holds users. `/etc/group` holds groups and members. `/etc/shadow` holds password hashes and is readable only by root.

### Mode anatomy

```text
-rw-r--r--  owner rw-  group r--  other r--
d rwx r-x r-x          directory
l rwx rwx rwx          symbolic link
```

| Letter | On a file | On a directory |
|---|---|---|
| `r` | Read contents | List names |
| `w` | Change contents | Create, rename, delete entries |
| `x` | Execute | Enter and traverse |

Linux checks root, then owner, then group, then other. It stops at the first match. It does not combine the bits.

### Common modes

| Mode | Use |
|---|---|
| `600` | Private file, key, or secret. |
| `640` | File read by one group. |
| `644` | Public file that does not run. |
| `755` | Public directory or program. |
| `2775` | Shared directory with setgid. |
| `1777` | Shared temp directory with sticky bit. |

### Daily commands

```bash
chmod 640 app.js           # octal mode
chmod u+x script.sh        # add owner execute
sudo chown deploy:app app.js
sudo usermod -aG app alice # append a group
umask 002                  # group-writable defaults
getfacl /srv/shop/logs     # show ACL
sudo setfacl -m u:alice:rwx /srv/shop/logs
sudo -l                    # show sudo rights
sudo visudo -f /etc/sudoers.d/app
```

### Shared directory recipe

```bash
sudo groupadd app
sudo usermod -aG app alice
sudo chown -R deploy:app /srv/shop
sudo chmod 2775 /srv/shop /srv/shop/logs
umask 002
```

The leading `2` is setgid: new entries keep group `app`. `umask 002` makes new files group-writable. Do not use `777`.

### Permission denied questions

1. Which user runs the process? Check `id` or `ps -o user=`.
2. Who owns the file? Check `ls -l` or `stat`.
3. Which class matches: owner, group, or other?
4. Can you enter every parent directory? Run `namei -l <path>`.
5. Is an ACL or a read-only mount involved?

### Full lessons and lab

- Day 2 overview: `docs/day-02.html`
- Lesson 1: `docs/lessons/0004-users-and-groups.html`
- Lesson 2: `docs/lessons/0005-read-permissions.html`
- Lesson 3: `docs/lessons/0006-umask-acl-and-sudo.html`
- Lab: `docs/labs/day-02-lab.html`
- Reference: `docs/reference/permissions.html`

## Next sections

Days 3–7 will be added as the course is published.
