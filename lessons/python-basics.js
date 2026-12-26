// Course: Python Basics (15 lessons, including the guided project).
// Step types and fields are explained in CONTRIBUTING.md. Check your changes with: npm run validate
window.TRACKS = window.TRACKS || [];
window.TRACKS.push({
  id: 'py',
  lang: 'python',
  name: { en: 'Python Basics', am: 'የፓይተን መሰረታዊ ነገሮች' },
  blurb: {
    en: 'Write your first real programs: printing, variables, decisions, loops and lists.',
    am: 'የመጀመሪያ ፕሮግራሞችዎን ይጻፉ፦ ማተም፣ ተለዋዋጮች፣ ውሳኔዎች፣ ዙሮች እና ዝርዝሮች።'
  },
  units: [
    {
      title: 'First steps',
      lessons: [
        {
          id: 'py-print',
          title: 'Your first line of code',
          steps: [
            {
              type: 'learn',
              title: 'print() shows things on screen',
              text: "<p>Programs talk back to you with <code>print()</code>. Whatever you put inside the parentheses gets shown.</p><p>Text needs quotes around it. Numbers don't. Press <b>Run</b> to try it.</p>",
              code: `print("Selam, world!")
print(2026)`
            },
            {
              type: 'choice',
              q: 'What does this show?',
              code: 'print(3 + 4)',
              mono: true,
              options: ['3 + 4', '7', '34', 'An error'],
              answer: 1,
              why: 'Without quotes, Python does the math first and prints the result.'
            },
            {
              type: 'choice',
              q: 'Which line prints the word <code>coffee</code>?',
              mono: true,
              options: ['print(coffee)', 'print("coffee")', '"coffee".print', 'print[coffee]'],
              answer: 1,
              why: 'Text (a <em>string</em>) needs quotes. Without them, Python looks for a variable named coffee.'
            },
            {
              type: 'fill',
              q: 'Complete the code so it prints <code>Good morning</code>.',
              template: '___("Good morning")',
              tokens: ['print', 'show', 'echo', 'say'],
              answer: ['print'],
              why: "<code>print</code> is Python's built-in function for output."
            },
            {
              type: 'code',
              q: 'Print the line <code>Hello, Addis Ababa!</code>',
              starter: `# Write your code below
`,
              expect: 'Hello, Addis Ababa!',
              hint: 'Use print() with the text in quotes. Capitals and punctuation must match.',
              solution: `# Write your code below
print("Hello, Addis Ababa!")`
            }
          ]
        },
        {
          id: 'py-vars',
          title: 'Variables',
          steps: [
            {
              type: 'learn',
              title: 'Variables are labels for values',
              text: '<p>A variable stores a value under a name so you can use it later. The <code>=</code> sign means "store this", not "is equal to".</p>',
              code: `city = "Addis Ababa"
year = 2026
print(city)
print(year)`
            },
            {
              type: 'choice',
              q: 'What is the value of <code>x</code> at the end?',
              code: `x = 5
x = x + 2`,
              mono: true,
              options: ['5', '2', '7', 'x + 2'],
              answer: 2,
              why: 'Python works out the right side first (5 + 2 = 7), then stores 7 back in x.'
            },
            {
              type: 'order',
              q: 'Put the lines in order so the program prints <code>Hi, Abebe</code>.',
              lines: ['name = "Abebe"', 'greeting = "Hi, " + name', 'print(greeting)'],
              why: 'A variable has to exist before you use it, and code runs top to bottom.'
            },
            {
              type: 'fill',
              q: 'This should print <code>6</code>. Pick the right value.',
              template: `cups = ___
print(cups * 2)`,
              tokens: ['3', '"3"', 'three', '6'],
              answer: ['3'],
              why: '<code>3 * 2</code> is 6. The string <code>"3"</code> would repeat the text and print <code>33</code>.'
            },
            {
              type: 'code',
              q: 'Make a variable called <code>steps</code> that holds <code>4200</code>, then print it.',
              starter: '',
              expect: '4200',
              hint: 'Two lines: steps = 4200, then print(steps).',
              solution: `steps = 4200
print(steps)`
            }
          ]
        },
        {
          id: 'py-strings',
          title: 'Working with text',
          steps: [
            {
              type: 'learn',
              title: 'f-strings mix text and values',
              text: '<p>Put an <code>f</code> before the quotes and you can drop variables into text with curly braces.</p>',
              code: `name = "Lia"
km = 3
print(f"{name} walked {km} km today")`
            },
            {
              type: 'choice',
              q: 'What does <code>len("buna")</code> give?',
              mono: true,
              options: ['3', '4', '5', '"buna"'],
              answer: 1,
              why: 'len() counts characters: b, u, n, a is 4.'
            },
            {
              type: 'fill',
              q: 'Finish the f-string.',
              template: `name = "Lia"
print(___"Hi {name}")`,
              tokens: ['f', 's', '%', '$'],
              answer: ['f'],
              why: 'The f prefix tells Python to fill in the parts in curly braces.'
            },
            {
              type: 'choice',
              q: 'What prints?',
              code: `word = "walk"
print(word.upper())`,
              mono: true,
              options: ['walk', 'WALK', 'Walk', 'upper'],
              answer: 1,
              why: '.upper() gives back the text in capital letters.'
            },
            {
              type: 'code',
              q: 'Using the variables, print exactly <code>Hawassa has 3 parks</code>.',
              starter: `city = "Hawassa"
parks = 3
`,
              expect: 'Hawassa has 3 parks',
              hint: 'Try print(f"{city} has {parks} parks")',
              solution: `city = "Hawassa"
parks = 3
print(f"{city} has {parks} parks")`
            }
          ]
        }
      ]
    },
    {
      title: 'Decisions and loops',
      lessons: [
        {
          id: 'py-if',
          title: 'Making decisions',
          steps: [
            {
              type: 'learn',
              title: 'if runs code only when something is true',
              text: '<p><code>if</code> checks a condition. <code>else</code> covers every other case. The indented lines belong to the line above them, so spacing matters in Python.</p>',
              code: `temp = 31
if temp > 30:
    print("Hot day, drink water")
else:
    print("Nice day for a walk")`
            },
            {
              type: 'choice',
              q: 'If <code>temp = 20</code>, what prints?',
              options: ['Hot day, drink water', 'Nice day for a walk', 'Nothing', 'Both lines'],
              answer: 1,
              why: '20 > 30 is false, so the else block runs.'
            },
            {
              type: 'order',
              q: 'Build a program that prints <code>Too fast</code>.',
              lines: ['speed = 45', 'if speed > 35:', '    print("Too fast")', 'else:', '    print("OK")'],
              why: 'The value comes first, then the condition with its indented block, then else.'
            },
            {
              type: 'choice',
              q: 'Which operator checks whether two values are equal?',
              mono: true,
              options: ['=', '==', '=>', '!='],
              answer: 1,
              why: 'One = stores a value. Two == compares values.'
            },
            {
              type: 'code',
              q: 'Print <code>pass</code> if <code>score</code> is 60 or more, otherwise print <code>retry</code>.',
              starter: `score = 72
`,
              expect: 'pass',
              hint: 'Use >= for "60 or more", and indent the print lines.',
              solution: `score = 72
if score >= 60:
    print("pass")
else:
    print("retry")`
            }
          ]
        },
        {
          id: 'py-loops',
          title: 'Repeating with for',
          steps: [
            {
              type: 'learn',
              title: 'Loops repeat work for you',
              text: '<p>A <code>for</code> loop runs its block once for each item. <code>range(3)</code> gives 0, 1, 2: it starts at 0 and stops <em>before</em> 3.</p>',
              code: `for n in range(3):
    print("Lap", n)`
            },
            {
              type: 'choice',
              q: 'How many lines does this print?',
              code: `for i in range(5):
    print(i)`,
              mono: true,
              options: ['4', '5', '6', '0'],
              answer: 1,
              why: 'range(5) is 0, 1, 2, 3, 4: five numbers.'
            },
            {
              type: 'fill',
              q: 'Print every city in the list.',
              template: `cities = ["Addis", "Kigali", "Nairobi"]
for city in ___:
    print(city)`,
              tokens: ['cities', 'city', 'range', 'print'],
              answer: ['cities'],
              why: 'You loop over the list (cities). Each item is called city inside the loop.'
            },
            {
              type: 'code',
              q: 'Print the numbers 1 to 5, each on its own line.',
              starter: '',
              expect: `1
2
3
4
5`,
              hint: 'range(1, 6) starts at 1 and stops before 6.',
              solution: `for n in range(1, 6):
    print(n)`
            }
          ]
        },
        {
          id: 'py-lists',
          title: 'Lists',
          steps: [
            {
              type: 'learn',
              title: 'Lists hold many values in order',
              text: '<p>Positions in a list start at 0. <code>.append()</code> adds an item to the end.</p>',
              code: `fruits = ["mango", "avocado"]
fruits.append("banana")
print(fruits)
print(fruits[0])`
            },
            {
              type: 'choice',
              q: 'What does <code>fruits[1]</code> give?',
              code: 'fruits = ["mango", "avocado", "banana"]',
              options: ['mango', 'avocado', 'banana', 'An error'],
              answer: 1,
              why: 'Positions start at 0, so position 1 is the second item.'
            },
            {
              type: 'fill',
              q: 'Add 15 to the end of the list.',
              template: `nums = [4, 8]
nums.___(15)
print(nums)`,
              tokens: ['append', 'add', 'push', 'insert'],
              answer: ['append'],
              why: 'Python lists use append(). (push is the JavaScript word.)'
            },
            {
              type: 'code',
              q: 'Print the total of all the step counts.',
              starter: `steps = [3200, 5100, 4700]
`,
              expect: '13000',
              hint: 'sum() adds up every number in a list.',
              solution: `steps = [3200, 5100, 4700]
print(sum(steps))`
            }
          ]
        }
      ]
    },
    {
      title: 'Functions',
      lessons: [
        {
          id: 'py-def',
          title: 'Writing functions',
          steps: [
            {
              type: 'learn',
              title: 'Name a piece of work and reuse it',
              text: '<p><code>def</code> creates a function. The indented lines are its body, and <code>return</code> sends a result back. You can call the function as many times as you like.</p>',
              code: `def birr_to_santim(birr):
    return birr * 100

print(birr_to_santim(5))
print(birr_to_santim(12))`
            },
            {
              type: 'choice',
              q: 'What does this print?',
              code: `def add(a, b):
    return a + b

print(add(2, 3))`,
              mono: true,
              options: ['5', '23', 'a + b', 'None'],
              answer: 0,
              why: 'The function adds its two inputs and returns 5.'
            },
            {
              type: 'fill',
              q: 'Make the function hand back its greeting.',
              template: `def greet(name):
    ___ "Selam, " + name`,
              tokens: ['return', 'print', 'give', 'def'],
              answer: ['return'],
              why: '<code>return</code> sends the value back to whoever called the function.'
            },
            {
              type: 'order',
              q: 'Put the lines in order so the program prints <code>12</code>.',
              lines: ['def area(w, h):', '    return w * h', 'print(area(3, 4))'],
              why: 'Define the function first, then call it.'
            },
            {
              type: 'code',
              q: 'Finish <code>double</code> so it returns twice its input. The last line should print <code>42</code>.',
              starter: `def double(n):
    # your code here
    pass

print(double(21))
`,
              hint: 'Replace pass with: return n * 2',
              solution: `def double(n):
    return n * 2

print(double(21))`
            }
          ]
        },
        {
          id: 'py-args',
          title: 'Default values',
          steps: [
            {
              type: 'learn',
              title: 'Inputs that have a usual value',
              text: '<p>Give a parameter a default with <code>=</code>. Callers can skip it, or pass a different value by name.</p>',
              code: `def price(cups, each=40):
    return cups * each

print(price(3))
print(price(3, each=50))`
            },
            {
              type: 'choice',
              q: 'What does <code>price(2)</code> return?',
              code: `def price(cups, each=40):
    return cups * each`,
              mono: true,
              options: ['80', '2', '40', 'An error'],
              answer: 0,
              why: '<code>each</code> uses its default, 40, so 2 × 40 = 80.'
            },
            {
              type: 'choice',
              q: 'A function with no <code>return</code> line gives back…',
              mono: true,
              options: ['None', '0', '""', 'An error'],
              answer: 0,
              why: 'Python returns <code>None</code>, its value for "nothing", when there\'s no return.'
            },
            {
              type: 'code',
              q: 'Write <code>total(prices, vat=0.15)</code> that returns the sum of the prices plus VAT, rounded to 2 decimals. Print <code>total([100, 50])</code>.',
              starter: `def total(prices, vat=0.15):
    # your code here
    pass

print(total([100, 50]))
`,
              hint: 'return round(sum(prices) * (1 + vat), 2)',
              solution: `def total(prices, vat=0.15):
    return round(sum(prices) * (1 + vat), 2)

print(total([100, 50]))`
            }
          ]
        }
      ]
    },
    {
      title: 'Working with collections',
      lessons: [
        {
          id: 'py-dicts',
          title: 'Dictionaries',
          steps: [
            {
              type: 'learn',
              title: 'Look things up by name',
              text: '<p>A dictionary stores <em>key: value</em> pairs. Look up a value with its key, add new pairs, and loop over both with <code>.items()</code>. These prices are made up.</p>',
              code: `prices = {"teff": 120, "coffee": 600}
prices["onion"] = 45
for item, p in prices.items():
    print(item, p)`
            },
            {
              type: 'choice',
              q: 'How do you get the price of coffee?',
              mono: true,
              options: ['prices["coffee"]', 'prices.coffee', 'prices(coffee)', 'prices[coffee]'],
              answer: 0,
              why: 'Square brackets with the key in quotes.'
            },
            {
              type: 'fill',
              q: 'Check whether the dictionary has a key.',
              template: `if "salt" ___ prices:
    print("We sell salt")`,
              tokens: ['in', 'of', 'has', 'at'],
              answer: ['in'],
              why: '<code>in</code> checks the keys of a dictionary.'
            },
            {
              type: 'code',
              q: 'Print the name of the most expensive item.',
              starter: `prices = {"teff": 120, "coffee": 600, "onion": 45}
`,
              hint: 'max(prices, key=prices.get) finds the key with the biggest value.',
              solution: `prices = {"teff": 120, "coffee": 600, "onion": 45}
print(max(prices, key=prices.get))`
            }
          ]
        },
        {
          id: 'py-while',
          title: 'while loops and break',
          steps: [
            {
              type: 'learn',
              title: 'Repeat until something changes',
              text: '<p>A <code>while</code> loop repeats as long as its condition is true. <code>break</code> leaves a loop early. <code>+=</code> adds to a variable.</p>',
              code: `savings = 0
week = 0
while savings < 500:
    week += 1
    savings += 120
print(week, savings)`
            },
            {
              type: 'choice',
              q: 'What does <code>break</code> do?',
              options: [
                'Stops the loop right away',
                'Skips to the next item',
                'Restarts the loop',
                'Ends the whole program'
              ],
              answer: 0,
              why: 'break jumps out of the loop. (continue skips to the next item.)'
            },
            {
              type: 'fill',
              q: 'Stop the loop when <code>n</code> reaches 3, so it prints 0, 1 and 2.',
              template: `for n in range(10):
    if n == 3:
        ___
    print(n)`,
              tokens: ['break', 'stop', 'exit', 'end'],
              answer: ['break'],
              why: 'break leaves the loop before 3 is printed.'
            },
            {
              type: 'code',
              q: 'You save 150 birr a week. Print how many weeks it takes to save at least 1000 birr.',
              starter: `saved = 0
weeks = 0
`,
              hint: 'while saved < 1000: add 1 to weeks and 150 to saved. Then print(weeks).',
              solution: `saved = 0
weeks = 0
while saved < 1000:
    weeks += 1
    saved += 150
print(weeks)`
            }
          ]
        }
      ]
    },
    {
      title: 'Handling errors',
      lessons: [
        {
          id: 'py-errors',
          title: 'Reading error messages',
          steps: [
            {
              type: 'learn',
              title: 'Errors are clues, not failures',
              text: '<p>When Python stops, the last line says what went wrong:</p><p><code>NameError</code>: you used a name that doesn\'t exist, often a typo.<br><code>TypeError</code>: you mixed types, like text plus a number.<br><code>IndexError</code>: you asked for a list position that isn\'t there.<br><code>ValueError</code>: the type is right but the value isn\'t, like <code>int("abc")</code>.</p><p><code>int()</code> and <code>str()</code> convert between numbers and text.</p>',
              code: `age = "19"
print(int(age) + 1)
print("Age: " + str(20))`
            },
            {
              type: 'choice',
              q: 'Which error does <code>"5" + 3</code> cause?',
              mono: true,
              options: ['TypeError', 'NameError', 'IndexError', 'No error'],
              answer: 0,
              why: "You can't add text and a number without converting one of them."
            },
            {
              type: 'choice',
              q: 'You wrote <code>colour = "green"</code> and then <code>print(color)</code>. What happens?',
              mono: true,
              options: ['NameError', 'TypeError', 'It prints green', 'ValueError'],
              answer: 0,
              why: '<code>color</code> and <code>colour</code> are different names to Python.'
            },
            {
              type: 'code',
              q: 'This code crashes. Fix it so it prints <code>20</code>.',
              starter: `age = "19"
print(age + 1)
`,
              hint: 'Convert the text to a number with int(age).',
              solution: `age = "19"
print(int(age) + 1)`
            }
          ]
        },
        {
          id: 'py-try',
          title: 'try and except',
          steps: [
            {
              type: 'learn',
              title: 'Plan for things going wrong',
              text: '<p>Put risky code in <code>try</code>. If it raises the error named in <code>except</code>, Python runs that block instead of crashing.</p>',
              code: `text = "12x"
try:
    n = int(text)
    print(n)
except ValueError:
    print("Not a number:", text)`
            },
            {
              type: 'choice',
              q: 'When does the <code>except</code> block run?',
              options: ['Only when the try block raises that error', 'Every time', 'Never', 'Before the try block'],
              answer: 0,
              why: 'If nothing goes wrong, the except block is skipped.'
            },
            {
              type: 'order',
              q: 'Build code that prints <code>bad number</code> instead of crashing.',
              lines: ['try:', '    x = int("abc")', 'except ValueError:', '    print("bad number")'],
              why: 'try comes first, then the except block that handles the error.'
            },
            {
              type: 'code',
              q: "Finish <code>safe_int</code> so it returns the number, or 0 if the text isn't a number. The last line should print <code>7</code>.",
              starter: `def safe_int(text):
    # your code here
    pass

print(safe_int("7") + safe_int("seven"))
`,
              hint: 'try: return int(text)   except ValueError: return 0',
              solution: `def safe_int(text):
    try:
        return int(text)
    except ValueError:
        return 0

print(safe_int("7") + safe_int("seven"))`
            }
          ]
        }
      ]
    },
    {
      title: 'Modules and files',
      lessons: [
        {
          id: 'py-modules',
          title: 'Using modules',
          steps: [
            {
              type: 'learn',
              title: 'Borrow tools other people wrote',
              text: '<p><code>import</code> loads a module, a file of ready-made tools. <code>math</code> has rounding and roots, and <code>datetime</code> handles dates.</p>',
              code: `import math
print(math.sqrt(81))
print(math.ceil(4.2))

from datetime import date
print(date(2026, 9, 11).strftime("%A"))`
            },
            {
              type: 'choice',
              q: 'What does <code>math.ceil(4.2)</code> give?',
              mono: true,
              options: ['5', '4', '4.2', '4.0'],
              answer: 0,
              why: 'ceil rounds up to the next whole number.'
            },
            {
              type: 'fill',
              q: 'Load the math module.',
              template: `___ math
print(math.pi)`,
              tokens: ['import', 'include', 'using', 'require'],
              answer: ['import'],
              why: 'Python uses <code>import</code>. (The others come from different languages.)'
            },
            {
              type: 'code',
              q: 'A minibus seats 12 people. Print how many minibuses 50 people need.',
              starter: `import math
people = 50
`,
              hint: 'Divide and round up: math.ceil(people / 12)',
              solution: `import math
people = 50
print(math.ceil(people / 12))`
            }
          ]
        },
        {
          id: 'py-files',
          title: 'Reading and writing files',
          steps: [
            {
              type: 'learn',
              title: 'Save data and read it back',
              text: '<p><code>open(name, "w")</code> writes a new file, <code>"a"</code> adds to the end, and plain <code>open(name)</code> reads. <code>with</code> closes the file for you.</p>',
              code: `with open("notes.txt", "w") as f:
    f.write("buna\\nshai\\n")

with open("notes.txt") as f:
    for line in f:
        print(line.strip())`
            },
            {
              type: 'choice',
              q: 'What does the <code>"w"</code> mode do?',
              options: [
                'Writes, replacing what was in the file',
                'Adds to the end of the file',
                'Reads only',
                'Deletes the file'
              ],
              answer: 0,
              why: 'Use "a" (append) to keep what is already there.'
            },
            {
              type: 'fill',
              q: 'Add a line to the end of the file without erasing it.',
              template: `with open("log.txt", ___) as f:
    f.write("new line\\n")`,
              tokens: ['"a"', '"w"', '"r"', '"x"'],
              answer: ['"a"'],
              why: '"a" means append.'
            },
            {
              type: 'code',
              q: 'Write each city to <code>cities.txt</code> on its own line. Then read the file and print how many lines it has.',
              starter: `cities = ["Adama", "Hawassa", "Gondar"]
`,
              hint: 'Write with a for loop and "\\n". Read with f.readlines() and print its len().',
              solution: `cities = ["Adama", "Hawassa", "Gondar"]
with open("cities.txt", "w") as f:
    for c in cities:
        f.write(c + "\\n")
with open("cities.txt") as f:
    print(len(f.readlines()))`
            }
          ]
        }
      ]
    },
    {
      title: 'Guided project',
      lessons: [
        {
          id: 'py-project',
          title: 'Iqub tracker',
          project: true,
          steps: [
            {
              type: 'learn',
              title: 'Build a tracker for an iqub',
              text: "<p>An <b>iqub</b> is a savings group. Every round, each member pays the same amount, and one member takes home the whole pot. You'll build a program that tracks one, step by step. Your code carries over from each step to the next.</p><p>You'll use lists, functions, loops, f-strings and dictionaries. The names and amounts are made up.</p>"
            },
            {
              type: 'code',
              q: 'Step 1: Make a list called <code>members</code> with Almaz, Dawit, Hana and Yonas, and a variable <code>contribution</code> set to 500. Print how many members there are.',
              starter: `# Iqub tracker
`,
              hint: 'members = ["Almaz", "Dawit", "Hana", "Yonas"], then print(len(members))',
              solution: `# Iqub tracker
members = ["Almaz", "Dawit", "Hana", "Yonas"]
contribution = 500
print(len(members))`
            },
            {
              type: 'code',
              carry: true,
              q: 'Step 2: Add a function <code>pot_size(members, contribution)</code> that returns the total paid in one round. Print the pot size under your first line.',
              hint: 'return len(members) * contribution',
              solution: `# Iqub tracker
members = ["Almaz", "Dawit", "Hana", "Yonas"]
contribution = 500
print(len(members))

def pot_size(members, contribution):
    return len(members) * contribution

print(pot_size(members, contribution))`
            },
            {
              type: 'code',
              carry: true,
              q: 'Step 3: Members win in list order. Add <code>winner(members, round_number)</code>, where round 1 is the first member. Print the winner of round 3.',
              hint: 'Lists start at 0, so return members[round_number - 1]',
              solution: `# Iqub tracker
members = ["Almaz", "Dawit", "Hana", "Yonas"]
contribution = 500
print(len(members))

def pot_size(members, contribution):
    return len(members) * contribution

print(pot_size(members, contribution))

def winner(members, round_number):
    return members[round_number - 1]

print(winner(members, 3))`
            },
            {
              type: 'code',
              carry: true,
              q: 'Step 4: Print the full schedule, one line per round, like <code>Round 1: Almaz gets 2000 birr</code>.',
              hint: 'for i, name in enumerate(members, start=1): print(f"Round {i}: {name} gets {pot_size(members, contribution)} birr")',
              solution: `# Iqub tracker
members = ["Almaz", "Dawit", "Hana", "Yonas"]
contribution = 500
print(len(members))

def pot_size(members, contribution):
    return len(members) * contribution

print(pot_size(members, contribution))

def winner(members, round_number):
    return members[round_number - 1]

print(winner(members, 3))

for i, name in enumerate(members, start=1):
    print(f"Round {i}: {name} gets {pot_size(members, contribution)} birr")`
            },
            {
              type: 'code',
              carry: true,
              q: 'Step 5: In round 1, Yonas paid 0 and everyone else paid 500. Store this in a dictionary called <code>paid</code>, then print a line like <code>Yonas owes 500 birr</code> for anyone who paid less than the contribution.',
              hint: 'paid = {"Almaz": 500, "Dawit": 500, "Hana": 500, "Yonas": 0}. Loop with paid.items() and compare each amount to contribution.',
              solution: `# Iqub tracker
members = ["Almaz", "Dawit", "Hana", "Yonas"]
contribution = 500
print(len(members))

def pot_size(members, contribution):
    return len(members) * contribution

print(pot_size(members, contribution))

def winner(members, round_number):
    return members[round_number - 1]

print(winner(members, 3))

for i, name in enumerate(members, start=1):
    print(f"Round {i}: {name} gets {pot_size(members, contribution)} birr")

paid = {"Almaz": 500, "Dawit": 500, "Hana": 500, "Yonas": 0}
for name, amount in paid.items():
    if amount < contribution:
        print(f"{name} owes {contribution - amount} birr")`
            }
          ]
        }
      ]
    }
  ]
});
