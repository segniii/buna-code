// Course: HTML Basics (9 lessons, including the guided project).
// Step types and fields are explained in CONTRIBUTING.md. Check your changes with: npm run validate
window.TRACKS = window.TRACKS || [];
window.TRACKS.push({
  id: 'html',
  lang: 'html',
  name: { en: 'HTML Basics', am: 'የHTML መሰረታዊ ነገሮች' },
  blurb: {
    en: 'Build web pages: headings, text, lists, links, images, tables and forms.',
    am: 'የድረ-ገጽ ገጾችን ይገንቡ፦ ርዕሶች፣ ጽሑፍ፣ ዝርዝሮች፣ ሊንኮች፣ ምስሎች፣ ሰንጠረዦች እና ቅጾች።'
  },
  units: [
    {
      title: 'Your first page',
      lessons: [
        {
          id: 'html-tags',
          title: 'Tags and elements',
          steps: [
            {
              type: 'learn',
              title: 'HTML describes what is on a page',
              text: "<p>HTML uses <em>tags</em> in angle brackets. Most come in pairs: <code>&lt;h1&gt;</code> opens a big heading and <code>&lt;/h1&gt;</code> closes it. Everything between them is the element's content. Press <b>Run</b> to see the page.</p>",
              code: `<h1>Selam, Addis Ababa!</h1>
<p>Welcome to my first web page.</p>`
            },
            {
              type: 'choice',
              q: 'Which tag makes the biggest heading?',
              mono: true,
              options: ['<h1>', '<h6>', '<head>', '<big>'],
              answer: 0,
              why: 'Headings go from <code>&lt;h1&gt;</code> (biggest) to <code>&lt;h6&gt;</code> (smallest).'
            },
            {
              type: 'fill',
              q: 'Finish the paragraph.',
              template: '<___>Buna is ready.</p>',
              tokens: ['p', 'h1', 'br', 'div'],
              answer: ['p'],
              why: 'The opening and closing tags must match: <code>&lt;p&gt;</code> and <code>&lt;/p&gt;</code>.'
            },
            {
              type: 'code',
              q: 'Make an <code>&lt;h1&gt;</code> heading that says <code>Welcome to Hawassa</code>, and a paragraph under it that says <code>The lake is beautiful at sunset.</code>',
              starter: `<!-- Write your HTML below -->
`,
              hint: 'Use <h1>...</h1> for the heading and <p>...</p> for the paragraph.',
              solution: `<!-- Write your HTML below -->
<h1>Welcome to Hawassa</h1>
<p>The lake is beautiful at sunset.</p>
`,
              check: [
                { sel: 'h1', text: true },
                { sel: 'p', text: true }
              ]
            }
          ]
        },
        {
          id: 'html-structure',
          title: 'The shape of a page',
          steps: [
            {
              type: 'learn',
              title: 'Every page has a head and a body',
              text: '<p>A full page starts with <code>&lt;!DOCTYPE html&gt;</code>. Inside <code>&lt;html&gt;</code>, the <code>&lt;head&gt;</code> holds information about the page, such as the <code>&lt;title&gt;</code> shown on the browser tab. The <code>&lt;body&gt;</code> holds everything people see.</p>',
              code: `<!DOCTYPE html>
<html>
  <head>
    <title>Adama News</title>
  </head>
  <body>
    <h1>Adama News</h1>
    <p>Today: sunny and warm.</p>
  </body>
</html>`
            },
            {
              type: 'choice',
              q: 'Where does the content people see go?',
              mono: true,
              options: ['<body>', '<head>', '<title>', '<meta>'],
              answer: 0,
              why: 'The head is for information about the page. The body is the page itself.'
            },
            {
              type: 'order',
              q: 'Put the lines in order to build a correct page.',
              lines: [
                '<html>',
                '<head>',
                '<title>Gondar Guide</title>',
                '</head>',
                '<body>',
                '<h1>Gondar Guide</h1>',
                '</body>',
                '</html>'
              ],
              why: 'The head comes first, then the body, and each tag closes in reverse order.'
            },
            {
              type: 'code',
              q: 'Give this page the title <code>Bahir Dar Market</code> and a heading with the same words.',
              starter: `<!DOCTYPE html>
<html>
  <head>
    <title></title>
  </head>
  <body>

  </body>
</html>
`,
              hint: 'Put the words between <title> and </title>, and add <h1>Bahir Dar Market</h1> inside the body.',
              solution: `<!DOCTYPE html>
<html>
  <head>
    <title>Bahir Dar Market</title>
  </head>
  <body>
    <h1>Bahir Dar Market</h1>
  </body>
</html>
`,
              check: [
                { sel: 'title', text: true },
                { sel: 'h1', text: true }
              ]
            }
          ]
        }
      ]
    },
    {
      title: 'Text and lists',
      lessons: [
        {
          id: 'html-text',
          title: 'Formatting text',
          steps: [
            {
              type: 'learn',
              title: 'Bold, italic and line breaks',
              text: '<p><code>&lt;strong&gt;</code> marks important words (shown in bold), and <code>&lt;em&gt;</code> adds emphasis (shown in italics). <code>&lt;br&gt;</code> starts a new line and has no closing tag.</p>',
              code: '<p>The <strong>Great Ethiopian Run</strong> is in <em>Addis Ababa</em>.<br>Runners come from all over Africa.</p>'
            },
            {
              type: 'choice',
              q: 'Which tag marks words as important?',
              mono: true,
              options: ['<strong>', '<em>', '<br>', '<big>'],
              answer: 0,
              why: '<code>&lt;strong&gt;</code> means "important", and browsers show it in bold.'
            },
            {
              type: 'fill',
              q: 'Put the word <code>today</code> in italics.',
              template: '<p>The market is open <___>today</em>.</p>',
              tokens: ['em', 'strong', 'i', 'br'],
              answer: ['em'],
              why: 'It must match the closing <code>&lt;/em&gt;</code>.'
            },
            {
              type: 'code',
              q: 'Write a paragraph that says <code>Coffee is served in three rounds.</code> with the words <code>three rounds</code> inside <code>&lt;strong&gt;</code>.',
              starter: '',
              hint: '<p>Coffee is served in <strong>three rounds</strong>.</p>',
              solution: `<p>Coffee is served in <strong>three rounds</strong>.</p>
`,
              check: [
                { sel: 'p', text: true },
                { sel: 'p strong', text: true }
              ]
            }
          ]
        },
        {
          id: 'html-lists',
          title: 'Lists',
          steps: [
            {
              type: 'learn',
              title: 'Bulleted and numbered lists',
              text: '<p><code>&lt;ul&gt;</code> makes a bulleted list and <code>&lt;ol&gt;</code> a numbered one. Each item goes in <code>&lt;li&gt;</code>.</p>',
              code: `<h2>Packing for Lalibela</h2>
<ul>
  <li>Water</li>
  <li>Walking shoes</li>
</ul>
<h2>Steps to make shai</h2>
<ol>
  <li>Boil water</li>
  <li>Add tea and spices</li>
</ol>`
            },
            {
              type: 'choice',
              q: 'Which tag makes a numbered list?',
              mono: true,
              options: ['<ol>', '<ul>', '<li>', '<nl>'],
              answer: 0,
              why: '<code>ol</code> means "ordered list". <code>ul</code> is "unordered".'
            },
            {
              type: 'order',
              q: 'Build a list of two cities.',
              lines: ['<ul>', '  <li>Kigali</li>', '  <li>Nairobi</li>', '</ul>'],
              why: 'The list items go between the opening and closing <code>&lt;ul&gt;</code> tags.'
            },
            {
              type: 'code',
              q: 'Make a bulleted list of the three rounds of the coffee ceremony: <code>Abol</code>, <code>Tona</code> and <code>Baraka</code>.',
              starter: `<h2>Coffee ceremony rounds</h2>
`,
              hint: 'One <ul>, with three <li> items inside it.',
              solution: `<h2>Coffee ceremony rounds</h2>
<ul>
  <li>Abol</li>
  <li>Tona</li>
  <li>Baraka</li>
</ul>
`,
              check: [
                { sel: 'ul', count: true },
                { sel: 'ul li', count: true },
                { sel: 'li', text: true },
                { sel: 'li:last-child', text: true }
              ]
            }
          ]
        }
      ]
    },
    {
      title: 'Links and images',
      lessons: [
        {
          id: 'html-links',
          title: 'Links',
          steps: [
            {
              type: 'learn',
              title: 'Links connect pages',
              text: '<p>The <code>&lt;a&gt;</code> tag makes a link. Its <code>href</code> <em>attribute</em> holds the address to go to. Attributes go inside the opening tag.</p>',
              code: '<p>Read about <a href="https://en.wikipedia.org/wiki/Lalibela">Lalibela</a>.</p>'
            },
            {
              type: 'choice',
              q: "Which attribute holds a link's address?",
              mono: true,
              options: ['href', 'src', 'link', 'url'],
              answer: 0,
              why: '<code>href</code> stands for "hypertext reference".'
            },
            {
              type: 'code',
              q: 'Make a link with the text <code>Visit Axum</code> that goes to <code>axum.html</code>.',
              starter: '',
              hint: '<a href="axum.html">Visit Axum</a>',
              solution: `<a href="axum.html">Visit Axum</a>
`,
              check: [
                { sel: 'a', text: true },
                { sel: 'a', attr: 'href' }
              ]
            }
          ]
        },
        {
          id: 'html-images',
          title: 'Images',
          steps: [
            {
              type: 'learn',
              title: 'Pictures, with a description',
              text: "<p><code>&lt;img&gt;</code> shows a picture from the <code>src</code> address and has no closing tag. Always add <code>alt</code>: it describes the picture for people who use screen readers, and appears if the image can't load.</p>",
              code: '<img src="icons/icon-192.png" alt="A sini cup of coffee" width="96">'
            },
            {
              type: 'choice',
              q: 'What is the <code>alt</code> attribute for?',
              options: [
                "Describing the image for people who can't see it",
                'Making the image bigger',
                'Choosing the file',
                'Adding a border'
              ],
              answer: 0,
              why: 'Screen readers read the alt text aloud, and it shows when the image fails to load.'
            },
            {
              type: 'code',
              q: 'Show the picture at <code>icons/icon-192.png</code> with the alt text <code>Buna Code logo</code>.',
              starter: '',
              hint: '<img src="icons/icon-192.png" alt="Buna Code logo">',
              solution: `<img src="icons/icon-192.png" alt="Buna Code logo">
`,
              check: [
                { sel: 'img', attr: 'src' },
                { sel: 'img', attr: 'alt' }
              ]
            }
          ]
        }
      ]
    },
    {
      title: 'Tables and forms',
      lessons: [
        {
          id: 'html-tables',
          title: 'Tables',
          steps: [
            {
              type: 'learn',
              title: 'Rows and columns',
              text: '<p>A <code>&lt;table&gt;</code> is made of rows, <code>&lt;tr&gt;</code>. Each row holds header cells, <code>&lt;th&gt;</code>, or data cells, <code>&lt;td&gt;</code>. The prices here are made up.</p>',
              code: `<table border="1">
  <tr><th>Item</th><th>Price</th></tr>
  <tr><td>Teff (1 kg)</td><td>120 birr</td></tr>
  <tr><td>Onions (1 kg)</td><td>45 birr</td></tr>
</table>`
            },
            {
              type: 'choice',
              q: 'Which tag is one row of a table?',
              mono: true,
              options: ['<tr>', '<td>', '<th>', '<row>'],
              answer: 0,
              why: '<code>tr</code> means "table row". Cells go inside it.'
            },
            {
              type: 'code',
              q: 'Make a table with a header row (<code>City</code>, <code>Region</code>) and two data rows: <code>Hawassa</code> / <code>Sidama</code> and <code>Mekelle</code> / <code>Tigray</code>.',
              starter: '',
              hint: 'One <tr> with two <th> cells, then two <tr> rows with two <td> cells each.',
              solution: `<table>
  <tr><th>City</th><th>Region</th></tr>
  <tr><td>Hawassa</td><td>Sidama</td></tr>
  <tr><td>Mekelle</td><td>Tigray</td></tr>
</table>
`,
              check: [
                { sel: 'tr', count: true },
                { sel: 'th', count: true },
                { sel: 'td', count: true },
                { sel: 'th', text: true },
                { sel: 'td', text: true }
              ]
            }
          ]
        },
        {
          id: 'html-forms',
          title: 'Forms',
          steps: [
            {
              type: 'learn',
              title: 'Asking people for information',
              text: "<p>A <code>&lt;form&gt;</code> collects answers. <code>&lt;input&gt;</code> makes a box to type in, and <code>&lt;label&gt;</code> names it. A label's <code>for</code> must match the input's <code>id</code>, so tapping the label selects the box.</p>",
              code: `<form>
  <label for="city">Your city</label>
  <input id="city" type="text">
  <button>Send</button>
</form>`
            },
            {
              type: 'choice',
              q: 'How does a label connect to its input?',
              mono: true,
              options: [
                'label for="x" matches input id="x"',
                'The label goes inside <head>',
                'Both use the same class',
                "They can't be connected"
              ],
              answer: 0,
              why: 'Matching <code>for</code> and <code>id</code> links them, which helps everyone, including screen reader users.'
            },
            {
              type: 'code',
              q: 'Make a form with a label <code>Your name</code> for an input with <code>id="name"</code>, and a button that says <code>Join the club</code>.',
              starter: `<form>

</form>
`,
              hint: '<label for="name">Your name</label> <input id="name" type="text"> <button>Join the club</button>',
              solution: `<form>
  <label for="name">Your name</label>
  <input id="name" type="text">
  <button>Join the club</button>
</form>
`,
              check: [
                { sel: 'label', text: true },
                { sel: 'label', attr: 'for' },
                { sel: 'input', attr: 'id' },
                { sel: 'button', text: true }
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
          id: 'html-project',
          title: 'Cafe home page',
          project: true,
          steps: [
            {
              type: 'learn',
              title: 'Build a home page for a cafe',
              text: "<p>You'll build the home page for Abol House, a cafe in Adama: a heading, a menu, a link, a timetable and a footer. Your code carries over from each step to the next. Press <b>Run</b> any time to see your page. The cafe and prices are made up.</p>"
            },
            {
              type: 'code',
              q: 'Step 1: Add an <code>&lt;h1&gt;</code> that says <code>Abol House</code> and a paragraph that says <code>Fresh buna in Adama.</code>',
              starter: `<!-- Abol House home page -->
`,
              hint: '<h1>Abol House</h1> then <p>Fresh buna in Adama.</p>',
              solution: `<!-- Abol House home page -->
<h1>Abol House</h1>
<p>Fresh buna in Adama.</p>
`,
              check: [
                { sel: 'h1', text: true },
                { sel: 'p', text: true }
              ]
            },
            {
              type: 'code',
              carry: true,
              q: 'Step 2: Add a bulleted menu with three items: <code>Buna: 40 birr</code>, <code>Macchiato: 60 birr</code> and <code>Shai: 25 birr</code>.',
              hint: 'A <ul> with three <li> items.',
              solution: `<!-- Abol House home page -->
<h1>Abol House</h1>
<p>Fresh buna in Adama.</p>
<ul>
  <li>Buna: 40 birr</li>
  <li>Macchiato: 60 birr</li>
  <li>Shai: 25 birr</li>
</ul>
`,
              check: [
                { sel: 'ul li', count: true },
                { sel: 'li', text: true },
                { sel: 'li:last-child', text: true }
              ]
            },
            {
              type: 'code',
              carry: true,
              q: 'Step 3: Add a link with the text <code>How to find us</code> that goes to <code>#visit</code>.',
              hint: '<a href="#visit">How to find us</a>',
              solution: `<!-- Abol House home page -->
<h1>Abol House</h1>
<p>Fresh buna in Adama.</p>
<ul>
  <li>Buna: 40 birr</li>
  <li>Macchiato: 60 birr</li>
  <li>Shai: 25 birr</li>
</ul>
<a href="#visit">How to find us</a>
`,
              check: [
                { sel: 'a', text: true },
                { sel: 'a', attr: 'href' }
              ]
            },
            {
              type: 'code',
              carry: true,
              q: 'Step 4: Add a table of the coffee rounds. Header cells <code>Round</code> and <code>Time</code>, then rows for <code>Abol</code> 8:00, <code>Tona</code> 10:00 and <code>Baraka</code> 12:00.',
              hint: 'A header <tr> with two <th>, then three <tr> rows with two <td> each.',
              solution: `<!-- Abol House home page -->
<h1>Abol House</h1>
<p>Fresh buna in Adama.</p>
<ul>
  <li>Buna: 40 birr</li>
  <li>Macchiato: 60 birr</li>
  <li>Shai: 25 birr</li>
</ul>
<a href="#visit">How to find us</a>
<table>
  <tr><th>Round</th><th>Time</th></tr>
  <tr><td>Abol</td><td>8:00</td></tr>
  <tr><td>Tona</td><td>10:00</td></tr>
  <tr><td>Baraka</td><td>12:00</td></tr>
</table>
`,
              check: [
                { sel: 'tr', count: true },
                { sel: 'th', count: true },
                { sel: 'td', count: true },
                { sel: 'tr:last-child td', text: true }
              ]
            },
            {
              type: 'code',
              carry: true,
              q: 'Step 5: Finish with a <code>&lt;footer&gt;</code> that has <code>id="visit"</code> (so your link jumps to it) and says <code>Find us near the bus station in Adama.</code>',
              hint: '<footer id="visit">Find us near the bus station in Adama.</footer>',
              solution: `<!-- Abol House home page -->
<h1>Abol House</h1>
<p>Fresh buna in Adama.</p>
<ul>
  <li>Buna: 40 birr</li>
  <li>Macchiato: 60 birr</li>
  <li>Shai: 25 birr</li>
</ul>
<a href="#visit">How to find us</a>
<table>
  <tr><th>Round</th><th>Time</th></tr>
  <tr><td>Abol</td><td>8:00</td></tr>
  <tr><td>Tona</td><td>10:00</td></tr>
  <tr><td>Baraka</td><td>12:00</td></tr>
</table>
<footer id="visit">Find us near the bus station in Adama.</footer>
`,
              check: [
                { sel: 'footer', attr: 'id' },
                { sel: 'footer', text: true }
              ]
            }
          ]
        }
      ]
    }
  ]
});
