# Linux for DevOps Handbook

Version 1.0 — Days 1–7 complete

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

## Day 3: Processes and resources

### Read a process

| Question | Command |
|---|---|
| What is running? | `ps -ef` |
| What is my shell and its parent? | `ps -o pid,ppid,stat,comm -p $$` |
| What is the process tree? | `pstree -p` |
| What uses CPU? | `ps aux --sort=-%cpu \| head` |
| What uses memory? | `ps aux --sort=-%mem \| head` |

States: `R` running, `S` sleeping, `D` I/O wait, `T` stopped, `Z` zombie, `I` idle kernel thread.

### Signals

| Signal | Number | Use |
|---|---|---|
| `SIGTERM` | 15 | Ask to stop and clean up. Use first. |
| `SIGKILL` | 9 | Force stop. No cleanup. Last resort. |
| `SIGINT` | 2 | `Ctrl-C` in a terminal. |
| `SIGHUP` | 1 | Often reload configuration. |
| `SIGSTOP` | 19 | Pause. Cannot be caught. |

Find the PID first with `pgrep -a`. Check it with `kill -0 <pid>`. For a service, use `systemctl stop`.

### Load and memory

```bash
nproc                  # CPU count
uptime                 # load: 1, 5, 15 minutes
top                    # us, sy, wa, id; press 1 for per-core
free -h                # read available, not free
vmstat 1 5             # r, b, si, so
journalctl -k | grep -i oom
```

Load is the run queue plus uninterruptible I/O wait. Compare it with the CPU count. Linux uses spare RAM for page cache, so low `free` is normal. `available` is the headroom. The OOM killer ends a process when RAM and swap are full.

### Slow server checklist

1. `uptime` and `nproc` — is the queue long?
2. `top` — is CPU or I/O wait high?
3. `free -h` and `vmstat` — is memory under pressure?
4. Sort processes by CPU and memory.
5. `df -h` and `df -i` — is a disk full?
6. Read the app and kernel logs before a restart.

### Full lessons and lab

- Day 3 overview: `docs/day-03.html`
- Lesson 1: `docs/lessons/0007-processes-and-pids.html`
- Lesson 2: `docs/lessons/0008-signals-and-jobs.html`
- Lesson 3: `docs/lessons/0009-cpu-memory-and-load.html`
- Lab: `docs/labs/day-03-lab.html`
- Reference: `docs/reference/processes.html`

## Day 4: systemd, services, and logs

### Unit sections

| Section | Question | Keys |
|---|---|---|
| `[Unit]` | What is it? | `Description`, `After`, `Wants` |
| `[Service]` | How to run it? | `Type`, `User`, `WorkingDirectory`, `ExecStart`, `Restart` |
| `[Install]` | When at boot? | `WantedBy=multi-user.target` |

Package units live in `/usr/lib/systemd/system`. Your units go in `/etc/systemd/system`. Edit with `systemctl edit` for a drop-in. Run `daemon-reload` after any change.

### Service commands

```bash
systemctl status app --no-pager
systemctl is-enabled app
systemctl is-active app
sudo systemctl enable --now app
sudo systemctl restart app
systemctl cat app
systemctl --failed
```

`start` changes now. `enable` changes boot. They are separate.

### Logs

```bash
journalctl -u app -n 50 --no-pager
journalctl -u app -f
journalctl -u app --since "15 minutes ago"
journalctl -p err -b
journalctl --disk-usage
```

Plain files may also exist under `/var/log`: `syslog`, `auth.log`, `nginx/access.log`, `nginx/error.log`. `logrotate` rotates them.

### Timers

A `name.timer` starts `name.service`. Use `OnCalendar=` for a schedule and `Persistent=true` to catch up after downtime.

```bash
systemctl list-timers --all
systemd-analyze calendar daily
sudo systemctl enable --now backup.timer
```

### Failed service checklist

1. `systemctl status` — read the first error.
2. `journalctl -u` — read the app message.
3. `systemctl cat` — confirm the loaded unit.
4. Check `ExecStart`: absolute path and execute bit.
5. Test as the service user.
6. Check the port with `ss -tulpn`.
7. Run `daemon-reload` after edits.

### Full lessons and lab

- Day 4 overview: `docs/day-04.html`
- Lesson 1: `docs/lessons/0010-systemd-units.html`
- Lesson 2: `docs/lessons/0011-write-a-service.html`
- Lesson 3: `docs/lessons/0012-logs-and-timers.html`
- Lab: `docs/labs/day-04-lab.html`
- Reference: `docs/reference/services.html`

## Day 5: Networking and SSH

### Addresses and routes

```bash
ip -brief addr
ip route
ip route get 1.1.1.1
hostname -I
```

Private ranges: `10.0.0.0/8`, `172.16.0.0/12`, `192.168.0.0/16`. Loopback is `127.0.0.1`. The default route is the fallback gateway. On EC2, `ip addr` usually shows only the private address.

### DNS

```bash
getent hosts example.com
dig example.com +short
resolvectl status
cat /etc/resolv.conf
grep '^hosts' /etc/nsswitch.conf
```

`getent` uses the system order, usually `/etc/hosts` then DNS. `dig` asks DNS directly. A hosts entry can override a public name.

### Ports and HTTP

```bash
ss -tulpn
curl -I http://127.0.0.1:8080
curl -v http://127.0.0.1:8080/
curl --resolve shop.example.com:8080:127.0.0.1 http://shop.example.com:8080/
```

`127.0.0.1` is local only. `0.0.0.0` is every interface. A connection refused means no listener. A timeout often means a firewall or route. A 502 means the proxy cannot reach the app.

### Firewalls

```bash
sudo ufw allow OpenSSH
sudo ufw enable
sudo ufw status verbose
sudo ufw allow 80/tcp
sudo ufw delete allow 80/tcp
```

On AWS, the security group is a second firewall. Both must allow the traffic. Allow SSH before enabling ufw.

### SSH

```bash
ssh-keygen -t ed25519 -C "laptop key" -f ~/.ssh/lab_key
ssh-copy-id -i ~/.ssh/lab_key.pub <user>@<server>
ssh -L 8080:127.0.0.1:3000 <host>
ssh -J <bastion> <host>
sudo sshd -t
sudo systemctl reload ssh
```

Private key `600`, `.ssh` directory `700`. Safe server settings: `PasswordAuthentication no`, `PermitRootLogin no`. Test a new session before closing the old one.

### Connection checklist

1. DNS: `getent hosts`.
2. Route: `ip route get`.
3. Socket: `ss -tulpn`.
4. Host firewall: `ufw status`.
5. Cloud firewall: security group.
6. App: `curl` from localhost.
7. Logs: app, Nginx, or proxy.

### Full lessons and lab

- Day 5 overview: `docs/day-05.html`
- Lesson 1: `docs/lessons/0013-ip-routes-and-dns.html`
- Lesson 2: `docs/lessons/0014-ports-and-firewalls.html`
- Lesson 3: `docs/lessons/0015-ssh-keys-and-tunnels.html`
- Lab: `docs/labs/day-05-lab.html`
- Reference: `docs/reference/networking.html`

## Day 6: Storage, packages, Bash, and security

### Storage layers

| Layer | Example | Tool |
|---|---|---|
| Block device | `/dev/nvme0n1` | `lsblk` |
| Partition | `/dev/nvme0n1p1` | `lsblk` |
| Filesystem | ext4, XFS | `blkid`, `mkfs` |
| Mount point | `/`, `/data` | `findmnt` |

```bash
lsblk -f
findmnt -T /var/log
df -h
df -i
du -sh /var/log
sudo lsof +L1
```

A filesystem can have free blocks and no free inodes. If `df` and `du` disagree, look for a deleted file held open. Restart the process to return the space.

### fstab

```text
UUID=<uuid>  /data  ext4  defaults,nofail  0  2
```

Use a UUID, not a device name. `nofail` stops a missing data disk from blocking boot. Test with `sudo mount -a` before a reboot.

### Packages

```bash
sudo apt update
apt list --upgradable
sudo apt install <pkg>
dpkg -L <pkg>
dpkg -S /path/to/file
apt policy <pkg>
sudo apt remove <pkg>
sudo apt autoremove
```

`apt update` refreshes lists. `apt upgrade` changes packages. `dpkg` records what is installed.

### Bash skeleton

```bash
#!/usr/bin/env bash
set -euo pipefail

src="${1:-}"
if [[ -z "$src" ]]; then
  echo "usage: $0 <source>" >&2
  exit 2
fi
```

Quote variables. Test inputs before destructive work. Use absolute paths in scheduled jobs. Test the failure path.

### Security audit

```bash
ss -tulpn
sudo sshd -T | grep -E '^(permitrootlogin|passwordauthentication) '
sudo ufw status verbose
sudo lastb -n 10
sudo journalctl -u ssh --since today | grep -i failed
sudo find /etc /srv /var/www -xdev -type f -perm -0002 2>/dev/null
```

Patch, use least privilege, key-only SSH, narrow ports, tight file modes, and read the logs. Never commit a secret. If one leaks, rotate it first.

### Full lessons and lab

- Day 6 overview: `docs/day-06.html`
- Lesson 1: `docs/lessons/0016-disks-mounts-and-space.html`
- Lesson 2: `docs/lessons/0017-packages-and-bash.html`
- Lesson 3: `docs/lessons/0018-server-security-basics.html`
- Lab: `docs/labs/day-06-lab.html`
- Reference: `docs/reference/storage.html`

## Day 7: Troubleshooting and the final project

### The six layers

| Layer | Test | Failure |
|---|---|---|
| DNS | `getent hosts` | Could not resolve |
| TCP | `ss`, `nc -vz` | Refused or timeout |
| TLS | `curl -vI https://` | Certificate error |
| HTTP | `curl -I` | 404, 500, 502, 504 |
| App | `systemctl status`, `journalctl` | Crash, restart loop |
| Resource | `df -h`, `free -h`, `namei -l` | Full, OOM, permission |

Test from the outside in. Stop at the first layer that fails. Change one thing at a time.

### Evidence commands

```bash
systemctl status <unit> --no-pager
journalctl -u <unit> -n 100 --no-pager
systemctl cat <unit>
ss -tulpn
curl -v --max-time 5 http://127.0.0.1:<port>/
sudo tail -50 /var/log/nginx/error.log
df -h
df -i
free -h
uptime
namei -l /srv/app/server.js
```

Copy evidence before a restart. A restart can hide the cause.

### Deploy recipe

```bash
sudo useradd --system --home /srv/shop --shell /usr/sbin/nologin deploy
sudo mkdir -p /srv/shop
sudo chown deploy:deploy /srv/shop
# write server.js, /etc/shop.env (640, root:deploy)
# write /etc/systemd/system/shop.service
sudo systemctl daemon-reload
sudo systemctl enable --now shop
# Nginx proxy_pass http://127.0.0.1:3000
sudo nginx -t
sudo systemctl reload nginx
```

Verify: app on loopback, proxy on loopback, public URL, service state, proxy log.

### Status codes

| Code | Meaning | Check |
|---|---|---|
| 404 | Path not found | Nginx location, app route |
| 500 | App error | App journal |
| 502 | Bad gateway | Upstream process and port |
| 504 | Gateway timeout | App latency, database, load |

### Incident notes

Write the start time, symptom, last known good time, what changed, evidence, hypothesis, fix, verification, and follow-up. A deploy without a rollback path is a guess.

### Full lessons and lab

- Day 7 overview: `docs/day-07.html`
- Lesson 1: `docs/lessons/0019-troubleshooting-with-evidence.html`
- Lesson 2: `docs/lessons/0020-deploy-node-with-nginx.html`
- Lesson 3: `docs/lessons/0021-production-runbook.html`
- Final lab: `docs/labs/day-07-lab.html`
- Reference: `docs/reference/troubleshooting.html`

## The whole course in one page

1. **Filesystem:** one tree, paths, inodes, links, mounts.
2. **Identity:** UID, GID, groups, `rwx`, umask, ACLs, sudo.
3. **Processes:** PID, state, signals, CPU, memory, load.
4. **Services:** units, users, restart rules, journal, timers.
5. **Network:** address, route, DNS, port, firewall, SSH.
6. **Storage and software:** disks, mounts, packages, scripts, security.
7. **Operations:** evidence, layers, deploy, verify, rollback, runbook.

If you can explain each line above with one command and one failure mode, you can operate a small Linux server.
