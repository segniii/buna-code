# Contributing to Buna Code

Thank you for helping more Ethiopians learn to code. You don't need to be an expert. Fixing a typo or improving one Amharic word counts.

## Ground rules

- **Write original content.** Don't copy lessons, exercises or text from other apps, courses or books. Write it yourself, in your own words.
- **Use local examples.** Ethiopian cities, coffee, transport, markets, weather and names make lessons easier to relate to.
- **Label practice data.** If numbers are made up, say so in the lesson. If you use real data, name the source in the lesson text.
- **Keep it kind and simple.** Short sentences, one new idea per lesson, and no jargon before it's explained.

## Check your work

Before you open a pull request, run the validator. It needs Node.js 18+ and Python 3.

```
npm install
npm run validate
```

It runs every solution in every language (it needs Python 3 with pandas, Node.js and a Java JDK 17 or newer) and makes sure answers, tokens and expected outputs line up. It should end with "All N lessons look good."

## Adding a lesson

Each course has its own file in the `lessons/` folder, such as `lessons/python-basics.js`. A course has `units`, a unit has `lessons`, and a lesson has `steps`. Give every lesson a unique `id`, and don't rename existing ids, because learners' progress is saved by id.

### Step types

```js
// 1. Explain an idea. "code" is optional and gets a Run button.
{ type: 'learn', title: '...', text: '<p>...</p>', code: '...' }

// 2. Multiple choice. "answer" is the position of the right option, counting from 0.
//    "mono: true" shows the options in code font.
{ type: 'choice', q: '...', code: 'optional', options: ['a', 'b', 'c', 'd'], answer: 1, mono: true, why: '...' }

// 3. Fill the gaps. Each ___ in the template is a blank. List the answers in order.
{ type: 'fill', q: '...', template: 'print(___)', tokens: ['"hi"', 'hi', '(hi)'], answer: ['"hi"'], why: '...' }

// 4. Put lines in order. Write the lines in the CORRECT order. The app shuffles them.
{ type: 'order', q: '...', lines: ['first', 'second', 'third'], why: '...' }

// 5. Coding challenge. The learner passes when their output matches the solution's output.
//    "expect" is optional. Without it, the app runs "solution" to find the expected output.
{ type: 'code', q: '...', starter: 'code the learner starts with', hint: '...', solution: '...', expect: 'optional' }
```

- `q`, `text`, `why` and `hint` may contain simple HTML such as `<code>`, `<b>` and `<em>`.
- Add `lang: 'python'` (or `javascript`, `r`, `sql`) to a step to use a different language from its course.
- For Java, write the whole program with `public class Main` and give `expect`, the exact output.
- For HTML and CSS, the `solution` is a page and `check` lists what to compare between the learner's page and the solution. Each rule picks elements with a CSS selector and measures one thing:

```js
check: [
  { sel: 'li', count: true },          // how many there are
  { sel: 'h1', text: true },           // their text
  { sel: 'a', attr: 'href' },          // an attribute
  { sel: 'h1', css: 'color' }          // a style, as the browser computes it
]
```

  Use longhand CSS properties in checks (`padding-top`, `border-top-color`), not shorthands like `padding`.
- For SQL, the course's `setup` creates the practice tables before every run. A lesson or step can have its own `setup` instead.
- Output is compared line by line, ignoring spaces at the end of lines. Ask for an exact output (such as "rounded to 1 decimal place" or "named avg_price") so there's only one right answer.

### Guided projects

Every course ends with a unit called "Guided project" that holds one lesson with `project: true`. A project starts with a `learn` step that explains the goal, then has several `code` steps that build one program together:

```js
{ id: 'py-project', title: 'Iqub tracker', project: true, steps: [
  { type: 'learn', title: '...', text: '<p>What we will build...</p>' },
  { type: 'code', q: 'Step 1: ...', starter: '# Iqub tracker\n', hint: '...', solution: '...' },
  { type: 'code', carry: true, q: 'Step 2: ...', hint: '...', solution: '...the step 1 solution, plus new lines...' }
]}
```

`carry: true` means the step starts with the learner's own code from the previous step. Each carry step's `solution` must begin with the previous step's solution, and the validator checks this (except in Java, where new methods go above `main`). Name the variables and functions you expect in each step's question, because later steps depend on them.

## Translating

### The interface

Interface text is in `i18n.js`. Each language is one block. To add a language:

1. Copy the whole `en: { ... }` block and change `en` to the language code (for example `om` for Afaan Oromo or `ti` for Tigrinya).
2. Translate every value. Some values are small functions like `n => \`Unit ${n}\``. Translate only the words and keep the `${...}` parts.
3. Add the language to `LANGS` at the top, for example `{ id: 'om', label: 'Afaan Oromoo' }`.

The Amharic (`am`) block is a first draft written without a native-speaker review, so corrections are very welcome.

### Lesson content

Any text field in the `lessons/` files can be a plain string or a translation object:

```js
title: { en: 'Variables', am: 'ተለዋዋጮች' },
why: { en: 'Positions start at 0.', am: 'ቦታዎች ከ0 ይጀምራሉ።' }
```

If a translation is missing, the app falls back to English. Translate the explanations, not the code: keywords like `print` and `SELECT` stay in English.

## Pull requests

1. Fork the repository and create a branch.
2. Make your change and run `npm run validate`.
3. Open the app and try your lesson.
4. Open a pull request that says what you added or fixed.
