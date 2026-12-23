// Course: JavaScript Basics (13 lessons, including the guided project).
// Step types and fields are explained in CONTRIBUTING.md. Check your changes with: npm run validate
window.TRACKS = window.TRACKS || [];
window.TRACKS.push({
  id: 'js',
  lang: 'javascript',
  name: { en: 'JavaScript Basics', am: 'የጃቫስክሪፕት መሰረታዊ ነገሮች' },
  blurb: {
    en: 'The language of the web: values, variables, functions and arrays.',
    am: 'የድረ-ገጽ ቋንቋ፦ እሴቶች፣ ተለዋዋጮች፣ ፋንክሽኖች እና አሬዮች።'
  },
  units: [
    {
      title: 'Getting started',
      lessons: [
        {
          id: 'js-log',
          title: 'Talking to the console',
          steps: [
            {
              type: 'learn',
              title: 'console.log() prints a value',
              text: '<p>In JavaScript, <code>console.log()</code> shows output. Lines usually end with a semicolon.</p>',
              code: `console.log("Hello from JavaScript");
console.log(10 * 3);`
            },
            {
              type: 'choice',
              q: 'What does this show?',
              code: 'console.log(2 + "2");',
              mono: true,
              options: ['4', '22', '"22"', 'An error'],
              answer: 1,
              why: 'Adding a number to a string glues them together as text, so you get 22.'
            },
            {
              type: 'fill',
              q: 'Make this print <code>ready</code>.',
              template: 'console.___("ready");',
              tokens: ['log', 'print', 'write', 'say'],
              answer: ['log'],
              why: 'console.log is the standard way to print in JavaScript.'
            },
            {
              type: 'code',
              q: 'Log the text <code>Buna time</code>.',
              starter: `// Write your code below
`,
              expect: 'Buna time',
              hint: 'console.log("...");',
              solution: `// Write your code below
console.log("Buna time");`
            }
          ]
        },
        {
          id: 'js-vars',
          title: 'let and const',
          steps: [
            {
              type: 'learn',
              title: 'Two ways to make a variable',
              text: "<p>Use <code>let</code> for values that will change and <code>const</code> for values that won't.</p>",
              code: `const city = "Memphis";
let visits = 1;
visits = visits + 1;
console.log(city, visits);`
            },
            {
              type: 'choice',
              q: 'Which one can be given a new value later?',
              mono: true,
              options: ['const', 'let', 'Both', 'Neither'],
              answer: 1,
              why: 'Giving a const a new value throws an error.'
            },
            {
              type: 'order',
              q: 'Put the lines in order so it prints <code>1</code>.',
              lines: ['let count = 0;', 'count = count + 1;', 'console.log(count);'],
              why: 'Create the variable, change it, then print it.'
            },
            {
              type: 'code',
              q: 'Log the total cost: <code>price</code> times <code>cups</code>.',
              starter: `const price = 3.5;
let cups = 4;
`,
              expect: '14',
              hint: 'console.log(price * cups);',
              solution: `const price = 3.5;
let cups = 4;
console.log(price * cups);`
            }
          ]
        },
        {
          id: 'js-fn',
          title: 'Functions',
          steps: [
            {
              type: 'learn',
              title: 'Functions are reusable recipes',
              text: '<p>A function takes inputs (called parameters) and can <code>return</code> a result.</p>',
              code: `function area(w, h) {
  return w * h;
}
console.log(area(4, 5));`
            },
            {
              type: 'choice',
              q: 'What does <code>double(6)</code> return?',
              code: `function double(n) {
  return n * 2;
}`,
              mono: true,
              options: ['6', '12', 'undefined', '62'],
              answer: 1,
              why: '6 * 2 is 12.'
            },
            {
              type: 'fill',
              q: 'Make the function hand back its greeting.',
              template: `function greet(name) {
  ___ "Hi " + name;
}`,
              tokens: ['return', 'log', 'give', 'print'],
              answer: ['return'],
              why: 'return sends a value back to the code that called the function.'
            },
            {
              type: 'code',
              q: 'Finish <code>square</code> so it returns a number times itself.',
              starter: `function square(n) {
  // your code here
}

console.log(square(9));
`,
              expect: '81',
              hint: 'Inside the function, write: return n * n;',
              solution: `function square(n) {
  return n * n;
}

console.log(square(9));`
            }
          ]
        }
      ]
    },
    {
      title: 'Arrays',
      lessons: [
        {
          id: 'js-arr',
          title: 'Arrays and loops',
          steps: [
            {
              type: 'learn',
              title: 'Arrays hold lists of values',
              text: '<p><code>push()</code> adds to the end, and <code>for...of</code> visits each item in turn.</p>',
              code: `const modes = ["bus", "bike"];
modes.push("walk");
for (const m of modes) {
  console.log(m);
}`
            },
            {
              type: 'choice',
              q: 'What is <code>[10, 20, 30].length</code>?',
              mono: true,
              options: ['2', '3', '30', '4'],
              answer: 1,
              why: 'length counts the items.'
            },
            {
              type: 'fill',
              q: 'Add "train" to the end of the array.',
              template: `const trips = ["bus"];
trips.___("train");`,
              tokens: ['push', 'append', 'add', 'put'],
              answer: ['push'],
              why: 'JavaScript arrays use push(). (append is the Python word.)'
            },
            {
              type: 'code',
              q: 'Log each item on its own line.',
              starter: `const modes = ["bus", "bike", "walk"];
`,
              expect: `bus
bike
walk`,
              hint: 'for (const m of modes) { console.log(m); }',
              solution: `const modes = ["bus", "bike", "walk"];
for (const m of modes) {
  console.log(m);
}`
            }
          ]
        },
        {
          id: 'js-map',
          title: 'map, filter and reduce',
          steps: [
            {
              type: 'learn',
              title: 'Transform, keep, combine',
              text: '<p><code>map</code> changes every item, <code>filter</code> keeps the items that pass a test, and <code>reduce</code> boils a list down to one value.</p>',
              code: `const mins = [12, 25, 8];
console.log(mins.map(m => m * 60));
console.log(mins.filter(m => m > 10));`
            },
            {
              type: 'choice',
              q: 'What does this give?',
              code: '[1, 2, 3].map(n => n * 10)',
              mono: true,
              options: ['[10, 20, 30]', '[1, 2, 3]', '60', '[11, 12, 13]'],
              answer: 0,
              why: 'map runs the function on every item and returns a new array.'
            },
            {
              type: 'fill',
              q: 'Keep only the numbers bigger than 10.',
              template: 'const big = [5, 12, 30].___(n => n > 10);',
              tokens: ['filter', 'map', 'find', 'sort'],
              answer: ['filter'],
              why: 'filter keeps the items where the test returns true.'
            },
            {
              type: 'code',
              q: 'Log the total minutes using <code>reduce</code>.',
              starter: `const mins = [12, 25, 8];
`,
              expect: '45',
              hint: 'mins.reduce((total, m) => total + m, 0)',
              solution: `const mins = [12, 25, 8];
console.log(mins.reduce((total, m) => total + m, 0));`
            }
          ]
        }
      ]
    },
    {
      title: 'Decisions and loops',
      lessons: [
        {
          id: 'js-if',
          title: 'if, else and comparisons',
          steps: [
            {
              type: 'learn',
              title: 'Choose what runs',
              text: '<p><code>if</code> runs a block when its condition is true. Use <code>===</code> to compare, <code>&amp;&amp;</code> for "and" and <code>||</code> for "or".</p>',
              code: `const hour = 15;
if (hour < 12) {
  console.log("Good morning");
} else {
  console.log("Good afternoon");
}
console.log(hour > 9 && hour < 17);`
            },
            {
              type: 'choice',
              q: 'What is <code>5 === "5"</code>?',
              mono: true,
              options: ['false', 'true', '5', 'An error'],
              answer: 0,
              why: '=== checks the type too, and a number is not a string.'
            },
            {
              type: 'fill',
              q: 'Both conditions must be true.',
              template: `if (age >= 18 ___ hasId) {
  console.log("Welcome");
}`,
              tokens: ['&&', '||', 'and', '&'],
              answer: ['&&'],
              why: '&& means "and". || means "or".'
            },
            {
              type: 'code',
              q: 'Log <code>hot</code> if <code>temp</code> is above 25, otherwise log <code>mild</code>.',
              starter: `const temp = 28;
`,
              hint: 'if (temp > 25) { console.log("hot"); } else { console.log("mild"); }',
              solution: `const temp = 28;
if (temp > 25) {
  console.log("hot");
} else {
  console.log("mild");
}`
            }
          ]
        },
        {
          id: 'js-loops',
          title: 'for and while loops',
          steps: [
            {
              type: 'learn',
              title: 'Count your way through',
              text: '<p>A classic <code>for</code> loop has three parts: a start, a condition, and a step. <code>i++</code> adds 1. A <code>while</code> loop just has a condition.</p>',
              code: `for (let i = 1; i <= 3; i++) {
  console.log("Lap", i);
}
let cups = 0;
while (cups < 2) {
  cups++;
}
console.log(cups);`
            },
            {
              type: 'choice',
              q: 'How many times does <code>for (let i = 0; i &lt; 4; i++)</code> run?',
              mono: true,
              options: ['4', '3', '5', '0'],
              answer: 0,
              why: 'i takes the values 0, 1, 2 and 3.'
            },
            {
              type: 'order',
              q: 'Build a program that logs <code>6</code>.',
              lines: [
                'let total = 0;',
                'for (let i = 1; i <= 3; i++) {',
                '  total = total + i;',
                '}',
                'console.log(total);'
              ],
              why: 'Start at 0, add 1 + 2 + 3 inside the loop, and log after it ends.'
            },
            {
              type: 'code',
              q: 'Use a loop to log 10, 20, 30, 40 and 50, each on its own line.',
              starter: '',
              hint: 'for (let i = 1; i <= 5; i++) { console.log(i * 10); }',
              solution: `for (let i = 1; i <= 5; i++) {
  console.log(i * 10);
}`
            }
          ]
        }
      ]
    },
    {
      title: 'Objects',
      lessons: [
        {
          id: 'js-obj',
          title: 'Objects',
          steps: [
            {
              type: 'learn',
              title: 'Group related values',
              text: '<p>An object holds named values, called properties. Read them with a dot, or with square brackets when the name is in a variable.</p>',
              code: `const cafe = { name: "Buna Bet", city: "Adama", seats: 30 };
console.log(cafe.name);
cafe.seats = 32;
console.log(cafe);`
            },
            {
              type: 'choice',
              q: 'How do you read the city?',
              mono: true,
              options: ['cafe.city', 'cafe->city', 'cafe(city)', 'city.cafe'],
              answer: 0,
              why: 'A dot followed by the property name.'
            },
            {
              type: 'fill',
              q: 'Read the property whose name is stored in <code>key</code>.',
              template: `const key = "seats";
console.log(cafe___);`,
              tokens: ['[key]', '.key', '(key)', '{key}'],
              answer: ['[key]'],
              why: '<code>cafe.key</code> would look for a property literally named "key".'
            },
            {
              type: 'code',
              q: "Log <code>Buna Bet has 30 seats</code> using the object's properties.",
              starter: `const cafe = { name: "Buna Bet", city: "Adama", seats: 30 };
`,
              hint: 'console.log(cafe.name + " has " + cafe.seats + " seats");',
              solution: `const cafe = { name: "Buna Bet", city: "Adama", seats: 30 };
console.log(cafe.name + " has " + cafe.seats + " seats");`
            }
          ]
        },
        {
          id: 'js-objarr',
          title: 'Lists of objects',
          steps: [
            {
              type: 'learn',
              title: 'Real data is often a list of objects',
              text: '<p><code>filter</code> and <code>map</code> work on objects too. <code>find</code> returns the first match, and <code>sort</code> takes a compare function.</p>',
              code: `const cafes = [
  { name: "Abol", seats: 40 },
  { name: "Tona", seats: 25 },
  { name: "Jebena", seats: 18 }
];
console.log(cafes.filter(c => c.seats > 20).map(c => c.name));
console.log(cafes.find(c => c.name === "Tona").seats);`
            },
            {
              type: 'choice',
              q: 'What does <code>find</code> return?',
              options: ['The first matching item', 'Every matching item', 'true or false', 'The position of the match'],
              answer: 0,
              why: 'filter returns all matches, and find returns just the first.'
            },
            {
              type: 'fill',
              q: 'Sort the cafes from fewest seats to most.',
              template: 'cafes.sort((a, b) => a.seats ___ b.seats);',
              tokens: ['-', '+', '>', '='],
              answer: ['-'],
              why: 'A negative result puts a first. Subtracting sorts numbers from smallest to largest.'
            },
            {
              type: 'code',
              q: 'Log the cafe names from most seats to fewest, one per line.',
              starter: `const cafes = [
  { name: "Abol", seats: 40 },
  { name: "Tona", seats: 25 },
  { name: "Jebena", seats: 18 },
  { name: "Kaffa", seats: 30 }
];
`,
              hint: 'cafes.sort((a, b) => b.seats - a.seats), then loop and log each name.',
              solution: `const cafes = [
  { name: "Abol", seats: 40 },
  { name: "Tona", seats: 25 },
  { name: "Jebena", seats: 18 },
  { name: "Kaffa", seats: 30 }
];
cafes.sort((a, b) => b.seats - a.seats);
for (const c of cafes) {
  console.log(c.name);
}`
            }
          ]
        }
      ]
    },
    {
      title: 'Text, JSON and errors',
      lessons: [
        {
          id: 'js-strings',
          title: 'Working with text',
          steps: [
            {
              type: 'learn',
              title: 'Template strings and text methods',
              text: '<p>Backticks make a template string, where <code>${...}</code> drops in any value. Strings also have handy methods like <code>toUpperCase</code>, <code>includes</code> and <code>split</code>.</p>',
              code: 'const city = "Hawassa";\nconsole.log(`Welcome to ${city}!`);\nconsole.log(city.toUpperCase());\nconsole.log(city.includes("wa"));\nconsole.log("buna,shai,spris".split(","));'
            },
            {
              type: 'choice',
              q: 'What does <code>`Total: ${2 + 3}`</code> produce?',
              mono: true,
              options: ['Total: 5', 'Total: ${2 + 3}', 'Total: 2 + 3', 'Total: 23'],
              answer: 0,
              why: 'Whatever is inside ${ } is worked out first.'
            },
            {
              type: 'fill',
              q: 'Break the text into a list of words.',
              template: 'const words = "buna shai spris".___(" ");',
              tokens: ['split', 'join', 'slice', 'cut'],
              answer: ['split'],
              why: 'split breaks text apart. join glues a list back together.'
            },
            {
              type: 'code',
              q: 'Log the name with a capital first letter: <code>Selam</code>.',
              starter: `const name = "selam";
`,
              hint: 'name[0].toUpperCase() + name.slice(1)',
              solution: `const name = "selam";
console.log(name[0].toUpperCase() + name.slice(1));`
            }
          ]
        },
        {
          id: 'js-json',
          title: 'JSON',
          steps: [
            {
              type: 'learn',
              title: 'The format apps use to share data',
              text: '<p>JSON is text that looks like a JavaScript object. Websites and apps send data in this format. <code>JSON.stringify</code> turns a value into JSON text, and <code>JSON.parse</code> turns JSON text back into a value.</p>',
              code: `const order = { drink: "buna", qty: 2 };
const text = JSON.stringify(order);
console.log(text);
const back = JSON.parse(text);
console.log(back.qty + 1);`
            },
            {
              type: 'choice',
              q: 'What does <code>JSON.parse</code> do?',
              options: [
                'Turns JSON text into a value you can use',
                'Turns a value into text',
                'Downloads data',
                'Checks spelling'
              ],
              answer: 0,
              why: 'stringify goes from a value to text. parse goes from text back to a value.'
            },
            {
              type: 'code',
              q: 'Read the JSON text and log the number of visitors plus 300.',
              starter: `const text = '{"city": "Gondar", "visitors": 1200}';
`,
              hint: 'const data = JSON.parse(text); then console.log(data.visitors + 300);',
              solution: `const text = '{"city": "Gondar", "visitors": 1200}';
const data = JSON.parse(text);
console.log(data.visitors + 300);`
            }
          ]
        },
        {
          id: 'js-errors',
          title: 'Handling errors',
          steps: [
            {
              type: 'learn',
              title: 'try, catch and throw',
              text: '<p>Code in <code>try</code> that fails jumps to <code>catch</code> instead of crashing. Your own code can raise an error with <code>throw new Error("message")</code>.</p>',
              code: `try {
  JSON.parse("{oops");
} catch (err) {
  console.log("Could not read it:", err.name);
}`
            },
            {
              type: 'choice',
              q: 'When does the <code>catch</code> block run?',
              options: ['When code inside try throws an error', 'Every time', 'After every loop', 'Never'],
              answer: 0,
              why: 'If nothing goes wrong, catch is skipped.'
            },
            {
              type: 'code',
              q: "Make <code>checkAge</code> throw an error with the message <code>Age can't be negative</code> when age is below 0. The code below it should then log that message.",
              starter: `function checkAge(age) {
  // your code here
  return age;
}

try {
  checkAge(-2);
} catch (err) {
  console.log(err.message);
}
`,
              hint: 'if (age < 0) { throw new Error("Age can\'t be negative"); }',
              solution: `function checkAge(age) {
  if (age < 0) {
    throw new Error("Age can't be negative");
  }
  return age;
}

try {
  checkAge(-2);
} catch (err) {
  console.log(err.message);
}`
            }
          ]
        }
      ]
    },
    {
      title: 'Guided project',
      lessons: [
        {
          id: 'js-project',
          title: 'Market basket calculator',
          project: true,
          steps: [
            {
              type: 'learn',
              title: 'Build a calculator for a trip to the market',
              text: "<p>You'll build a program that prices a shopping basket and prints a receipt. Your code carries over from each step to the next.</p><p>You'll use arrays, objects, functions, loops and template strings. The prices are made up.</p>"
            },
            {
              type: 'code',
              q: 'Step 1: Make an array called <code>items</code> of objects with <code>name</code> and <code>price</code> (birr per kg): teff 120, onion 45, tomato 60, coffee 600. Log how many items there are.',
              starter: `// Market basket
`,
              hint: 'const items = [{ name: "teff", price: 120 }, ...]; then console.log(items.length);',
              solution: `// Market basket
const items = [
  { name: "teff", price: 120 },
  { name: "onion", price: 45 },
  { name: "tomato", price: 60 },
  { name: "coffee", price: 600 }
];
console.log(items.length);`
            },
            {
              type: 'code',
              carry: true,
              q: 'Step 2: Write <code>priceOf(name)</code>, which finds an item\'s price, and <code>basketCost(basket)</code>, which adds up price × kg for a basket like <code>[{ name: "teff", kg: 5 }]</code>. Log the cost of 5 kg of teff and 2 kg of onion.',
              hint: 'priceOf: return items.find(i => i.name === name).price; basketCost: loop over the basket and add priceOf(b.name) * b.kg.',
              solution: `// Market basket
const items = [
  { name: "teff", price: 120 },
  { name: "onion", price: 45 },
  { name: "tomato", price: 60 },
  { name: "coffee", price: 600 }
];
console.log(items.length);

function priceOf(name) {
  return items.find(i => i.name === name).price;
}

function basketCost(basket) {
  let total = 0;
  for (const b of basket) {
    total += priceOf(b.name) * b.kg;
  }
  return total;
}

const basket = [{ name: "teff", kg: 5 }, { name: "onion", kg: 2 }];
console.log(basketCost(basket));`
            },
            {
              type: 'code',
              carry: true,
              q: 'Step 3: Log the name of the cheapest item.',
              hint: 'Copy the array before sorting: [...items].sort((a, b) => a.price - b.price)[0].name',
              solution: `// Market basket
const items = [
  { name: "teff", price: 120 },
  { name: "onion", price: 45 },
  { name: "tomato", price: 60 },
  { name: "coffee", price: 600 }
];
console.log(items.length);

function priceOf(name) {
  return items.find(i => i.name === name).price;
}

function basketCost(basket) {
  let total = 0;
  for (const b of basket) {
    total += priceOf(b.name) * b.kg;
  }
  return total;
}

const basket = [{ name: "teff", kg: 5 }, { name: "onion", kg: 2 }];
console.log(basketCost(basket));

console.log([...items].sort((a, b) => a.price - b.price)[0].name);`
            },
            {
              type: 'code',
              carry: true,
              q: 'Step 4: Write <code>receipt(basket)</code>. It should log one line per item, like <code>teff: 5 kg x 120 = 600 birr</code>, then <code>Total: 690 birr</code>. Call it with your basket.',
              hint: 'Inside a for...of loop: console.log(`${b.name}: ${b.kg} kg x ${priceOf(b.name)} = ${priceOf(b.name) * b.kg} birr`);',
              solution: '// Market basket\nconst items = [\n  { name: "teff", price: 120 },\n  { name: "onion", price: 45 },\n  { name: "tomato", price: 60 },\n  { name: "coffee", price: 600 }\n];\nconsole.log(items.length);\n\nfunction priceOf(name) {\n  return items.find(i => i.name === name).price;\n}\n\nfunction basketCost(basket) {\n  let total = 0;\n  for (const b of basket) {\n    total += priceOf(b.name) * b.kg;\n  }\n  return total;\n}\n\nconst basket = [{ name: "teff", kg: 5 }, { name: "onion", kg: 2 }];\nconsole.log(basketCost(basket));\n\nconsole.log([...items].sort((a, b) => a.price - b.price)[0].name);\n\nfunction receipt(basket) {\n  for (const b of basket) {\n    const p = priceOf(b.name);\n    console.log(`${b.name}: ${b.kg} kg x ${p} = ${p * b.kg} birr`);\n  }\n  console.log(`Total: ${basketCost(basket)} birr`);\n}\n\nreceipt(basket);'
            },
            {
              type: 'code',
              carry: true,
              q: 'Step 5: The shop gives 10% off. Log <code>With discount: 621 birr</code>, rounding the discounted total to a whole birr.',
              hint: 'Math.round(basketCost(basket) * 0.9)',
              solution: '// Market basket\nconst items = [\n  { name: "teff", price: 120 },\n  { name: "onion", price: 45 },\n  { name: "tomato", price: 60 },\n  { name: "coffee", price: 600 }\n];\nconsole.log(items.length);\n\nfunction priceOf(name) {\n  return items.find(i => i.name === name).price;\n}\n\nfunction basketCost(basket) {\n  let total = 0;\n  for (const b of basket) {\n    total += priceOf(b.name) * b.kg;\n  }\n  return total;\n}\n\nconst basket = [{ name: "teff", kg: 5 }, { name: "onion", kg: 2 }];\nconsole.log(basketCost(basket));\n\nconsole.log([...items].sort((a, b) => a.price - b.price)[0].name);\n\nfunction receipt(basket) {\n  for (const b of basket) {\n    const p = priceOf(b.name);\n    console.log(`${b.name}: ${b.kg} kg x ${p} = ${p * b.kg} birr`);\n  }\n  console.log(`Total: ${basketCost(basket)} birr`);\n}\n\nreceipt(basket);\n\nconsole.log(`With discount: ${Math.round(basketCost(basket) * 0.9)} birr`);'
            }
          ]
        }
      ]
    }
  ]
});
