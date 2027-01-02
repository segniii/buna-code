# Buna Code

**A free, open-source app for learning to code, made for Ethiopian learners.**

Buna Code teaches Python, JavaScript, R, SQL, HTML, CSS and Java through short lessons that run right in the browser. Open the link and start: there's nothing to install or sign up for. The interface works in English and Amharic (አማርኛ), and the examples use Ethiopian and African places, coffee culture and data.

## Why I made this

When I was in middle school and high school, my focus was on getting good grades, passing the entrance exam, and studying abroad. I was not very involved in extracurricular activities, and I had zero experience with coding.

After 12th grade, I got the opportunity to study in the US. I did well in my classes, but everyone around me seemed to know Python, C, C++, Java, JavaScript, HTML, and CSS. I knew none of them. I felt like I was already behind.

So I tried to learn. My first computer science class was easy for me because of the foundation Ethiopian schooling gave me in math, reasoning, and problem solving. What it did not give me was a proper education in programming. We had one IT class a week, where we learned how to create folders. Honestly, I don't remember much else.

That is when I understood that the gap was not about ability. It was about resources and access.

So I made this learning tool. It is free and open source, and it is made for Ethiopians. Many people in Ethiopia do not have a laptop or a PC, so it also works on a phone.

Segni

## Courses

| Course | Lessons | Guided project | Runs on | Needs internet? |
|---|---|---|---|---|
| Python Basics | 15 | Iqub (savings group) tracker | Pyodide | Once per session (about 10 MB) |
| JavaScript Basics | 13 | Market basket calculator | The browser itself | No |
| Python for Data | 13 | Rainfall report | Pyodide (+ pandas, about 15 MB, for the pandas unit) | Once per session |
| R for Data | 11 | Coffee harvest report | webR | Once per session (about 30 MB) |
| SQL for Data | 16 | Cafe chain report | SQLite (sql.js, included in `vendor/`) | No |
| HTML Basics | 9 | Cafe home page | The browser itself (live preview) | No |
| CSS Styling | 7 | Style the cafe page | The browser itself (live preview) | No |
| Java Basics | 10 | Bajaj fare calculator | [CheerpJ](https://cheerpj.com) (Java 17 in the browser) | Once per session (larger first download) |

Each lesson mixes five kinds of exercise: short explanations with code you can run, multiple choice, fill in the blank, putting lines in order, and real coding challenges that check your output. Learners can step back to review earlier steps in a lesson. Every course ends with a guided project, where one program is built step by step and the learner's code carries over from step to step.

The app also has a home page, a Playground for every language, XP, a daily goal and a day streak.

After the first download, the browser usually keeps the Python and R engines in its cache.

## Use it

**Live app: https://ebascanvas.com/buna-code/** (also reachable at https://segniii.github.io/buna-code/)

It works in any modern browser on a laptop, tablet or phone. On a phone, open the link and choose **Add to Home Screen** (iPhone: the Share button; Android: the ⋮ menu) to get an app icon. On touch screens, a row of code keys (Tab, brackets, quotes and more) appears above the Run button.

## Run it on your own computer

You need Python 3. On Windows, install it from python.org and tick **Add Python to PATH**.

- **Windows:** double-click `start-windows.bat`.
- **Mac:** double-click `start-mac.command`. If macOS blocks it, open **System Settings → Privacy & Security** and click **Open Anyway**.
- **Any computer:** in a terminal, go to this folder and run `python3 -m http.server 8765`, then open http://localhost:8765.
- **While designing:** open the folder in VS Code and use the **Live Server** extension. The page reloads every time you save.

Open the app through one of these options, not by double-clicking `index.html`: browsers block the code runners on plain files.

## Saving progress

- **Automatic, on each device:** finished lessons, lessons in progress (learners can leave and pick up where they stopped), XP, streak, settings and code are saved in the browser.
- **Cloud save (optional, no personal data):** learners can turn on cloud save to get a private save code, then enter it on another device to continue there. Progress from both devices is combined. Set-up steps for the project owner are in [supabase/SETUP.md](supabase/SETUP.md). Until it's set up, the Cloud save screen stays hidden.

## How updates reach learners

Every change pushed to the `main` branch publishes itself:

1. GitHub Actions runs the lesson checker (`npm run validate`).
2. If every lesson passes, the app is published to GitHub Pages, usually within 2 to 4 minutes. If any lesson fails, nothing is published and the live site keeps the last good version.
3. Each published version stamps its files with the commit id, so learners' browsers load the new files instead of old cached ones. Someone with the app already open gets the update when they refresh.

You can follow each run under the repository's **Actions** tab.

**To edit and publish from Windows:** install [GitHub Desktop](https://desktop.github.com), sign in, and choose **File → Clone repository → segniii/buna-code**. Edit the files in that folder (VS Code + Live Server is handy), then in GitHub Desktop write a short summary, click **Commit to main**, and click **Push origin**. For small text fixes, you can also edit a file directly on github.com with the pencil icon.

## Keyboard shortcuts

- **Enter:** check an answer or continue
- **1–4:** pick a multiple-choice answer
- **Ctrl + Enter** (Cmd + Enter on a Mac): run or check code in the editor
- **Alt + Left arrow:** look back at the previous step
- **Esc:** leave a lesson

## Project layout

| File | What it does |
|---|---|
| `index.html` | Loads everything |
| `styles.css` | All styling |
| `i18n.js` | Interface text in each language |
| `lessons/` | Course content, one file per course |
| `app.js` | Screens, lesson player, progress, playground |
| `runner.js` | Runs learner code and stops code that runs too long |
| `js-sandbox.html` | The locked-down page where learners' JavaScript runs, cut off from the app, the site's saved data and the network |
| `sql-format.js` | Formats SQL results as text tables |
| `cloud.js`, `config.js` | Optional cloud save, and its two public settings |
| `supabase/` | Database set-up for cloud save (`schema.sql`) and a step-by-step guide |
| `fonts/` | Bundled fonts (no calls to outside font services) |
| `icons/`, `manifest.webmanifest` | App icon and "Add to Home Screen" settings |
| `.github/workflows/publish.yml` | Checks lessons and publishes the site on every push |
| `vendor/sql.js/` | The SQLite engine (MIT licensed) |
| `tools/validate.mjs` | Checks every lesson's answers and solutions |

There's no build step and no framework. It's plain HTML, CSS and JavaScript, so anyone who knows the basics can contribute.

## Contributing

Lessons, translations, bug fixes and ideas are all welcome. See [CONTRIBUTING.md](CONTRIBUTING.md). The most useful things right now:

1. **Review the Amharic interface text** in `i18n.js`. It's a first draft and needs a native speaker's eye.
2. **Translate lessons** into Amharic, and add Afaan Oromo, Tigrinya, Somali or other languages.
3. **Write new lessons** with Ethiopian examples.

## Offline use (schools and low-bandwidth areas)

JavaScript and SQL already work offline. For Python and R, you can host the engines yourself. Download Pyodide and webR, put them on the same server as the app, and change `PY_URL` and `R_URLS` at the top of `runner.js`. A future version could bundle them as a downloadable "offline pack".

## Roadmap ideas

- Lesson content in Amharic and Afaan Oromo
- An offline pack for school computer labs
- A desktop app wrapper (Electron or Tauri)
- AI hints that explain a learner's error message in their language
- Courses using real Ethiopian open data, such as rainfall, population or market prices, with sources cited

## Privacy, security and licenses

- [PRIVACY.md](PRIVACY.md): no accounts or cookies, and only anonymous visit counts. Progress stays in the learner's own browser unless they turn on cloud save.
- [SECURITY.md](SECURITY.md): how to report a problem privately, and how the app is protected.
- [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md): the open-source software and fonts the app uses.

Buna Code is released under the MIT License. See [LICENSE](LICENSE).
