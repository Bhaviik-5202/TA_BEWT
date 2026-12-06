# Lab 06 – Practice `fs` Core Module

**Course:** 2501CS402 – Backend Web Technology (B. Tech. Semester – IV)

## Practicals Included

| # | Type | Practical | File |
| --- | --- | --- | --- |
| 1 | A | Read `data.txt` asynchronously using `fs.readFile()` | [P1.js](P1.js) |
| 2 | A | Read `info.txt` synchronously using `fs.readFileSync()` & compare async vs sync | [P2.js](P2.js) |
| 3 | A | Write text into `output.txt` | [P3.js](P3.js) |
| 4 | A | Append text into `output.txt` | [P4.js](P4.js) |
| 5 | B | Delete `temp.txt` using `fs.unlink()` | [P5.js](P5.js) |
| 6 | B | Create folder `my-data` using `fs.mkdir()` and handle `EEXIST` | [P6.js](P6.js) |
| 7 | B | List all files in `documents/` using `fs.readdir()` | [P7.js](P7.js) |
| 8 | C | Copy `source.txt` to `backup.txt` using `fs.copyFile()` | [P8.js](P8.js) |
| 9 | B | Check if `config.json` exists using `fs.existsSync()` | [P9.js](P9.js) |
| 10 | C | Watch `watchme.txt` changes using `fs.watch()` | [P10.js](P10.js) |

## Sample Data Files
Includes [data.txt](data.txt), [info.txt](info.txt), [output.txt](output.txt), [source.txt](source.txt), [backup.txt](backup.txt), [config.json](config.json), [watchme.txt](watchme.txt), and [documents/](documents).

## How to Run
```bash
node P1.js
# ...
node P10.js   # edit watchme.txt to trigger the watcher
```
