# QA Python Lab

Learn Python by answering real call-centre QA questions. Real Python runs right in your browser, on made-up data, so you can't break anything.

**Live page:** https://mizsashagunn.github.io/qa-python-lab/

## The 10 lessons

| # | You learn | The QA question |
|---|---|---|
| 1 | `print` and variables | Store and show a call's score |
| 2 | Lists | A week of pass rates |
| 3 | `for` loops | The type of each of the first 5 calls |
| 4 | `if` and counting | How many calls failed "resolved"? |
| 5 | Averages | The overall "resolved" pass rate |
| 6 | Dictionaries | Calls per call type |
| 7 | Functions | Your own reusable `pass_rate()` |
| 8 | Finding the lowest | Which call type fails most? |
| 9 | Reading a CSV file | Load the calls from a file, and add up talk time |
| 10 | A weekly trend | Did "resolved" drop after week 8? (then on to the [Control Chart Playground](https://mizsashagunn.github.io/control-chart-playground/)) |

Each lesson has hints and then the answer, instant checking against a fresh copy of the data, a plain-English takeaway, and Python errors explained in plain words. Code that runs for more than 5 seconds (like a loop that never ends) is stopped safely.

## The data

The same 720 made-up calls as the [QA SQL Lab](https://mizsashagunn.github.io/qa-sql-lab/) and [QA Excel Practice](https://mizsashagunn.github.io/qa-excel-practice/), generated from the same seed, so the answers match across all three. **Everything is invented.** Agents are ID numbers only, with no names and no real customers.

## How it works

- Python runs on **Pyodide** (Python 3.14 compiled to WebAssembly), bundled unmodified in `vendor/pyodide/`. It runs in a background worker, so a stuck loop can be stopped without freezing the page.
- Pyodide is pointed at its own bundled files, so **nothing is downloaded from anywhere else.** Before publishing, a test recorded every file the engine requested: only its own four files, with no outside services.
- The first visit takes a few seconds while Python loads (about 13 MB).
- It must be opened from a web address, because browsers won't run it from a file on your computer.

## Privacy

Everything runs in your browser. Your code and lesson progress are saved only on your device (local storage) and never sent anywhere. The page has no account, cookies, analytics or tracking, loads nothing from other websites, and uses your device's built-in font. **Erase my progress**, at the bottom of the page, deletes it.

The live site is hosted on GitHub Pages. GitHub may log visitors' IP addresses for security. See the [GitHub Privacy Statement](https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement).

## Credits and licences

- **Pyodide 314.0.8**, Mozilla Public License 2.0: see `vendor/pyodide/LICENSE-pyodide.txt`. Source: https://github.com/pyodide/pyodide
- **Python 3.14 standard library**, Python Software Foundation License: see `vendor/pyodide/LICENSE-python.txt`. Source: https://github.com/python/cpython
- "Python" is a registered trademark of the Python Software Foundation. This is an independent learning project, not affiliated with or endorsed by the Python Software Foundation or the Pyodide project.
- Lessons, page and data: made by Sasha Gunn. Built with [Claude](https://claude.ai). Released under the [MIT License](LICENSE).
