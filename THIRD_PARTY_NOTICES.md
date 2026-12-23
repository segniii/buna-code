# Third-party software

Buna Code's own code and lessons are released under the MIT License (see `LICENSE`). The app also uses this open-source software, each under its own license.

## Included in this repository

| Software | Where | License |
|---|---|---|
| [sql.js](https://github.com/sql-js/sql.js) 1.13.0, SQLite compiled to WebAssembly | `vendor/sql.js/` | MIT (see `vendor/sql.js/LICENSE`). SQLite itself is public domain. |
| [Inter](https://github.com/rsms/inter) font | `fonts/` | SIL Open Font License 1.1 (see `fonts/LICENSES/`) |
| [Sora](https://github.com/sora-xor/sora-font) font | `fonts/` | SIL Open Font License 1.1 |
| [JetBrains Mono](https://github.com/JetBrains/JetBrainsMono) font | `fonts/` | SIL Open Font License 1.1 |
| [Noto Sans Ethiopic](https://github.com/notofonts/ethiopic) font | `fonts/` | SIL Open Font License 1.1 |

The fonts were taken from the [Fontsource](https://fontsource.org) packages, unmodified, and include only the Latin and Ethiopic character sets.

## Loaded by the browser at run time (not included here)

| Software | Loaded from | License |
|---|---|---|
| [Pyodide](https://pyodide.org) 0.26.4, Python in the browser | cdn.jsdelivr.net | Mozilla Public License 2.0. Packages it loads, such as pandas, have their own licenses. |
| [webR](https://docs.r-wasm.org/webr/) 0.6.1, R in the browser | cdn.jsdelivr.net, or webr.r-wasm.org as a backup | MIT. R itself is GPL-2 or GPL-3. |

## Used only for development

The lesson checker uses [sql.js](https://github.com/sql-js/sql.js) and [webR](https://github.com/r-wasm/webr) from npm, installed with `npm install`. These aren't published with the app.
