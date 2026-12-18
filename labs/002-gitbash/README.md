 

# The Goal
Run a Bash script that backs up a folder and  time based rotation (7 days retention) then push it to GitHub with a README.

# Simple Folder Backup Script (with Time-Based Rotation)

This project contains a lightweight Bash script that creates compressed backups of a folder and automatically deletes backups older than a specified number of days.

## What the Script Does
- Creates a `.tar.gz` archive of a source directory.
- Stores backups in a destination directory.
- Names each backup using a timestamp for easy sorting.
- Removes backups older than `RETENTION_DAYS` using `find -mtime`.
- Requires no external dependencies beyond standard Unix tools.

## Configuration
Edit the variables at the top of the script:

- `SOURCE` — the folder you want to back up  
- `DEST` — where backups should be stored  
- `RETENTION_DAYS` — number of days to keep backups  



# What went wrong

- Unexpected EOF while looking for matching quotes
- Variables not expanding as a result of missing variable symbol
- tar: Cannot stat: No such file or directory
- tar: Removing leading "/" from member names

# Solution

- Fix broken quotes
- Use varaibles correctly
- Ensure source directory exists

# What I learned

- Always quote paths in Bash scripts to avoid unexpected behavior.

- Variables must start with $ or they will be treated as plain text.

- Tar warnings are not always errors—some are informational.

- Absolute paths matter; missing / changes the meaning entirely.

- Small syntax mistakes cause big problems in shell scripts.

-  Testing scripts step-by-step helps isolate issues quickly.

Example:
```bash
SOURCE="/home/darlington/myfiles"
DEST="/home/darlington/backup"
RETENTION_DAYS=7