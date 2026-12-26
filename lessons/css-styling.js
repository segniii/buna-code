// Course: CSS Styling (7 lessons, including the guided project).
// Step types and fields are explained in CONTRIBUTING.md. Check your changes with: npm run validate
window.TRACKS = window.TRACKS || [];
window.TRACKS.push({
  id: 'css',
  lang: 'css',
  name: { en: 'CSS Styling', am: 'በCSS ማስዋብ' },
  blurb: {
    en: 'Make pages look great: colors, text, spacing, borders and layout.',
    am: 'ገጾችን ያሳምሩ፦ ቀለሞች፣ ጽሑፍ፣ ክፍተት፣ ድንበሮች እና አቀማመጥ።'
  },
  units: [
    {
      title: 'Selectors and colors',
      lessons: [
        {
          id: 'css-intro',
          title: 'Your first styles',
          steps: [
            {
              type: 'learn',
              title: 'CSS decides how HTML looks',
              text: '<p>CSS goes inside a <code>&lt;style&gt;</code> tag. A <em>rule</em> has a <em>selector</em> (which elements), then properties and values in curly braces: <code>h1 { color: green; }</code>. Press <b>Run</b> to see it.</p>',
              code: `<style>
  h1 { color: #078930; }
  p { color: #DA121A; }
</style>
<h1>Ethiopian colors</h1>
<p>Green, yellow and red.</p>`
            },
            {
              type: 'choice',
              q: 'In <code>h1 { color: green; }</code>, what is <code>h1</code>?',
              options: ['The selector', 'The property', 'The value', 'The comment'],
              answer: 0,
              why: 'The selector picks which elements the rule styles. <code>color</code> is the property and <code>green</code> the value.'
            },
            {
              type: 'fill',
              q: 'Make the text color green.',
              template: `<style>
  h1 { ___: #078930; }
</style>`,
              tokens: ['color', 'colour', 'font', 'paint'],
              answer: ['color'],
              why: 'CSS uses the American spelling, <code>color</code>.'
            },
            {
              type: 'code',
              q: 'Make the paragraph text red: <code>#DA121A</code>.',
              starter: `<style>

</style>
<p>Selam from Dire Dawa!</p>
`,
              hint: 'Inside <style>, add: p { color: #DA121A; }',
              solution: `<style>
  p { color: #DA121A; }
</style>
<p>Selam from Dire Dawa!</p>
`,
              check: [
                { sel: 'p', css: 'color' }
              ]
            }
          ]
        },
        {
          id: 'css-classes',
          title: 'Classes and ids',
          steps: [
            {
              type: 'learn',
              title: 'Style only some elements',
              text: '<p>Give elements a <code>class</code> and select them with a dot: <code>.price</code>. An <code>id</code> names one unique element, selected with <code>#</code>: <code>#title</code>.</p>',
              code: `<style>
  .price { color: #078930; font-weight: bold; }
  #title { color: #DA121A; }
</style>
<h1 id="title">Merkato prices</h1>
<p>Teff: <span class="price">120 birr</span></p>
<p>Onions: <span class="price">45 birr</span></p>`
            },
            {
              type: 'choice',
              q: 'Which selector picks elements with <code>class="price"</code>?',
              mono: true,
              options: ['.price', '#price', 'price', '*price'],
              answer: 0,
              why: 'A dot selects a class. A hash (<code>#</code>) selects an id.'
            },
            {
              type: 'code',
              q: 'Give the <code>.highlight</code> class a yellow background: <code>background-color: #FCDD09</code>.',
              starter: `<style>

</style>
<p>The <span class="highlight">Great Ethiopian Run</span> is in November.</p>
`,
              hint: '.highlight { background-color: #FCDD09; }',
              solution: `<style>
  .highlight { background-color: #FCDD09; }
</style>
<p>The <span class="highlight">Great Ethiopian Run</span> is in November.</p>
`,
              check: [
                { sel: '.highlight', css: 'background-color' }
              ]
            }
          ]
        }
      ]
    },
    {
      title: 'Text and boxes',
      lessons: [
        {
          id: 'css-text',
          title: 'Fonts and text',
          steps: [
            {
              type: 'learn',
              title: 'Size, weight and alignment',
              text: '<p><code>font-size</code> sets how big text is, <code>font-weight</code> how bold, and <code>text-align</code> where it sits: <code>left</code>, <code>center</code> or <code>right</code>.</p>',
              code: `<style>
  h1 { font-size: 36px; text-align: center; }
  p { font-size: 18px; font-weight: bold; }
</style>
<h1>Simien Mountains</h1>
<p>Home of the gelada.</p>`
            },
            {
              type: 'choice',
              q: 'Which property centers text?',
              mono: true,
              options: ['text-align: center', 'align: middle', 'font-center: yes', 'center: text'],
              answer: 0,
              why: '<code>text-align</code> controls where text sits inside its box.'
            },
            {
              type: 'code',
              q: 'Make the heading <code>40px</code> big and centered.',
              starter: `<style>
  h1 {

  }
</style>
<h1>Welcome to Harar</h1>
`,
              hint: 'Inside the h1 rule: font-size: 40px; text-align: center;',
              solution: `<style>
  h1 {
    font-size: 40px;
    text-align: center;
  }
</style>
<h1>Welcome to Harar</h1>
`,
              check: [
                { sel: 'h1', css: 'font-size' },
                { sel: 'h1', css: 'text-align' }
              ]
            }
          ]
        },
        {
          id: 'css-box',
          title: 'Padding, borders and margins',
          steps: [
            {
              type: 'learn',
              title: 'Every element is a box',
              text: '<p>Each element is a box. <code>padding</code> is space inside the border, <code>border</code> draws the edge, and <code>margin</code> is space outside it. <code>border: 2px solid green</code> sets the width, style and color in one go.</p>',
              code: `<style>
  .card { padding: 16px; border: 2px solid #078930; margin: 12px; }
</style>
<div class="card">Kigali: clean streets and green hills.</div>
<div class="card">Accra: busy markets by the sea.</div>`
            },
            {
              type: 'choice',
              q: 'Which property adds space <em>inside</em> the border?',
              mono: true,
              options: ['padding', 'margin', 'border', 'gap'],
              answer: 0,
              why: 'Padding is inside the border. Margin is outside it.'
            },
            {
              type: 'code',
              q: 'Give <code>.card</code> <code>20px</code> of padding and a <code>3px solid #DA121A</code> border.',
              starter: `<style>

</style>
<div class="card">Lake Tana is the source of the Blue Nile.</div>
`,
              hint: '.card { padding: 20px; border: 3px solid #DA121A; }',
              solution: `<style>
  .card { padding: 20px; border: 3px solid #DA121A; }
</style>
<div class="card">Lake Tana is the source of the Blue Nile.</div>
`,
              check: [
                { sel: '.card', css: 'padding-top' },
                { sel: '.card', css: 'border-top-width' },
                { sel: '.card', css: 'border-top-style' },
                { sel: '.card', css: 'border-top-color' }
              ]
            }
          ]
        }
      ]
    },
    {
      title: 'Layout',
      lessons: [
        {
          id: 'css-flex',
          title: 'Flexbox',
          steps: [
            {
              type: 'learn',
              title: 'Line things up in a row',
              text: "<p><code>display: flex</code> puts an element's children side by side. <code>justify-content</code> spreads them out, and <code>gap</code> adds space between them.</p>",
              code: `<style>
  .row { display: flex; justify-content: space-between; gap: 8px; }
  .row div { padding: 8px; background-color: #FCDD09; }
</style>
<div class="row">
  <div>Abol</div>
  <div>Tona</div>
  <div>Baraka</div>
</div>`
            },
            {
              type: 'choice',
              q: "What does <code>display: flex</code> do to an element's children?",
              options: ['Puts them side by side in a row', 'Hides them', 'Makes the text bold', 'Adds a border'],
              answer: 0,
              why: 'Flexbox lays children out in a row (or a column, with flex-direction: column).'
            },
            {
              type: 'code',
              q: 'Make <code>.menu</code> a flex row with its items centered: <code>display: flex</code> and <code>justify-content: center</code>.',
              starter: `<style>

</style>
<div class="menu">
  <span>Buna</span>
  <span>Shai</span>
  <span>Spris</span>
</div>
`,
              hint: '.menu { display: flex; justify-content: center; }',
              solution: `<style>
  .menu { display: flex; justify-content: center; }
</style>
<div class="menu">
  <span>Buna</span>
  <span>Shai</span>
  <span>Spris</span>
</div>
`,
              check: [
                { sel: '.menu', css: 'display' },
                { sel: '.menu', css: 'justify-content' }
              ]
            }
          ]
        },
        {
          id: 'css-phones',
          title: 'Pages that fit phones',
          steps: [
            {
              type: 'learn',
              title: 'Most people will visit on a phone',
              text: '<p>Keep pages readable on small screens. <code>max-width</code> stops text from stretching too wide on big screens, and <code>width: 100%</code> lets images shrink to fit small ones. A <code>@media</code> rule changes styles only when the screen is narrow.</p>',
              code: `<style>
  .page { max-width: 600px; }
  img { width: 100%; }
  @media (max-width: 400px) {
    h1 { font-size: 22px; }
  }
</style>
<div class="page">
  <h1>Visiting Zanzibar</h1>
  <p>Narrow streets, spice markets and white beaches.</p>
</div>`
            },
            {
              type: 'choice',
              q: 'What does <code>max-width: 600px</code> do?',
              options: [
                'Stops the element from getting wider than 600px',
                'Makes it exactly 600px',
                'Hides it on phones',
                'Sets the text size'
              ],
              answer: 0,
              why: 'It can be narrower on a small screen, but never wider than 600px.'
            },
            {
              type: 'code',
              q: 'Stop <code>.page</code> from getting wider than <code>500px</code>.',
              starter: `<style>

</style>
<div class="page">
  <h1>Lalibela</h1>
  <p>Churches carved from solid rock.</p>
</div>
`,
              hint: '.page { max-width: 500px; }',
              solution: `<style>
  .page { max-width: 500px; }
</style>
<div class="page">
  <h1>Lalibela</h1>
  <p>Churches carved from solid rock.</p>
</div>
`,
              check: [
                { sel: '.page', css: 'max-width' }
              ]
            }
          ]
        }
      ]
    },
    {
      title: 'Guided project',
      lessons: [
        {
          id: 'css-project',
          title: 'Style the cafe page',
          project: true,
          steps: [
            {
              type: 'learn',
              title: 'Turn a plain page into a beautiful one',
              text: "<p>Here is the Abol House page from the HTML course, with no styles yet. Step by step, you'll add a background, colors, a flex menu, a price card and a footer. Your CSS carries over from each step to the next. Press <b>Run</b> to see your changes.</p>"
            },
            {
              type: 'code',
              q: 'Step 1: Style <code>body</code> with <code>font-family: sans-serif</code> and <code>background-color: #fffdf5</code>.',
              starter: `<style>
</style>
<h1>Abol House</h1>
<p class="tagline">Fresh buna in Adama, three rounds a day.</p>
<ul class="menu">
  <li>Buna</li>
  <li>Macchiato</li>
  <li>Shai</li>
</ul>
<div class="price">Buna: 40 birr</div>
<footer>Open every day, 7:00 to 20:00</footer>
`,
              hint: 'body { font-family: sans-serif; background-color: #fffdf5; }',
              solution: `<style>
  body { font-family: sans-serif; background-color: #fffdf5; }
</style>
<h1>Abol House</h1>
<p class="tagline">Fresh buna in Adama, three rounds a day.</p>
<ul class="menu">
  <li>Buna</li>
  <li>Macchiato</li>
  <li>Shai</li>
</ul>
<div class="price">Buna: 40 birr</div>
<footer>Open every day, 7:00 to 20:00</footer>
`,
              check: [
                { sel: 'body', css: 'background-color' },
                { sel: 'body', css: 'font-family' }
              ]
            },
            {
              type: 'code',
              carry: true,
              q: 'Step 2: Make the <code>h1</code> green (<code>#078930</code>) and centered.',
              hint: 'h1 { color: #078930; text-align: center; }',
              solution: `<style>
  body { font-family: sans-serif; background-color: #fffdf5; }
  h1 { color: #078930; text-align: center; }
</style>
<h1>Abol House</h1>
<p class="tagline">Fresh buna in Adama, three rounds a day.</p>
<ul class="menu">
  <li>Buna</li>
  <li>Macchiato</li>
  <li>Shai</li>
</ul>
<div class="price">Buna: 40 birr</div>
<footer>Open every day, 7:00 to 20:00</footer>
`,
              check: [
                { sel: 'h1', css: 'color' },
                { sel: 'h1', css: 'text-align' }
              ]
            },
            {
              type: 'code',
              carry: true,
              q: 'Step 3: Make <code>.menu</code> a centered flex row.',
              hint: '.menu { display: flex; justify-content: center; }',
              solution: `<style>
  body { font-family: sans-serif; background-color: #fffdf5; }
  h1 { color: #078930; text-align: center; }
  .menu { display: flex; justify-content: center; }
</style>
<h1>Abol House</h1>
<p class="tagline">Fresh buna in Adama, three rounds a day.</p>
<ul class="menu">
  <li>Buna</li>
  <li>Macchiato</li>
  <li>Shai</li>
</ul>
<div class="price">Buna: 40 birr</div>
<footer>Open every day, 7:00 to 20:00</footer>
`,
              check: [
                { sel: '.menu', css: 'display' },
                { sel: '.menu', css: 'justify-content' }
              ]
            },
            {
              type: 'code',
              carry: true,
              q: 'Step 4: Turn <code>.price</code> into a card: <code>12px</code> of padding and a <code>2px solid #078930</code> border.',
              hint: '.price { padding: 12px; border: 2px solid #078930; }',
              solution: `<style>
  body { font-family: sans-serif; background-color: #fffdf5; }
  h1 { color: #078930; text-align: center; }
  .menu { display: flex; justify-content: center; }
  .price { padding: 12px; border: 2px solid #078930; }
</style>
<h1>Abol House</h1>
<p class="tagline">Fresh buna in Adama, three rounds a day.</p>
<ul class="menu">
  <li>Buna</li>
  <li>Macchiato</li>
  <li>Shai</li>
</ul>
<div class="price">Buna: 40 birr</div>
<footer>Open every day, 7:00 to 20:00</footer>
`,
              check: [
                { sel: '.price', css: 'padding-top' },
                { sel: '.price', css: 'border-top-width' },
                { sel: '.price', css: 'border-top-color' }
              ]
            },
            {
              type: 'code',
              carry: true,
              q: 'Step 5: Give the <code>footer</code> a green background (<code>#078930</code>) and white text.',
              hint: 'footer { background-color: #078930; color: white; }',
              solution: `<style>
  body { font-family: sans-serif; background-color: #fffdf5; }
  h1 { color: #078930; text-align: center; }
  .menu { display: flex; justify-content: center; }
  .price { padding: 12px; border: 2px solid #078930; }
  footer { background-color: #078930; color: white; }
</style>
<h1>Abol House</h1>
<p class="tagline">Fresh buna in Adama, three rounds a day.</p>
<ul class="menu">
  <li>Buna</li>
  <li>Macchiato</li>
  <li>Shai</li>
</ul>
<div class="price">Buna: 40 birr</div>
<footer>Open every day, 7:00 to 20:00</footer>
`,
              check: [
                { sel: 'footer', css: 'background-color' },
                { sel: 'footer', css: 'color' }
              ]
            }
          ]
        }
      ]
    }
  ]
});
