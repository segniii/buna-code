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
| `bunarun-*.jar`, a small helper that compiles and runs learners' Java | `vendor/buna-java/` (source in `java-helper/`) | Buna Code's own code, MIT |

The fonts were taken from the [Fontsource](https://fontsource.org) packages, unmodified, and include only the Latin and Ethiopic character sets.

## Loaded by the browser at run time (not included here)

| Software | Loaded from | License |
|---|---|---|
| [Pyodide](https://pyodide.org) 0.26.4, Python in the browser | cdn.jsdelivr.net | Mozilla Public License 2.0. Packages it loads, such as pandas, have their own licenses. |
| [webR](https://docs.r-wasm.org/webr/) 0.6.1, R in the browser | cdn.jsdelivr.net, or webr.r-wasm.org as a backup | MIT. R itself is GPL-2 or GPL-3. |
| [CheerpJ](https://cheerpj.com) 5, Java in the browser, by Leaning Technologies | cjrtnc.leaningtech.com | Proprietary. Free for non-commercial open-source projects that show the "Built with CheerpJ" credit, which the app does in its footer. If Buna Code ever becomes commercial (for example by running ads), check the [CheerpJ licensing page](https://cheerpj.com/licensing/) first. |

## Used only for development

The lesson checker uses [sql.js](https://github.com/sql-js/sql.js), [webR](https://github.com/r-wasm/webr) and [jsdom](https://github.com/jsdom/jsdom) (MIT) from npm, plus a Java JDK, installed with `npm install`. These aren't published with the app.
