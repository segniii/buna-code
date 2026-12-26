// Course: Python for Data (13 lessons, including the guided project).
// Step types and fields are explained in CONTRIBUTING.md. Check your changes with: npm run validate
window.TRACKS = window.TRACKS || [];
window.TRACKS.push({
  id: 'data',
  lang: 'python',
  name: { en: 'Python for Data', am: 'ፓይተን ለዳታ' },
  blurb: {
    en: 'Count, filter and summarize data with plain Python. Practice numbers are made up.',
    am: 'በፓይተን ዳታ ይቁጠሩ፣ ያጣሩ እና ያጠቃልሉ። የልምምድ ቁጥሮቹ ምናባዊ ናቸው።'
  },
  units: [
    {
      title: 'Working with records',
      lessons: [
        {
          id: 'dp-dict',
          title: 'Dictionaries',
          steps: [
            {
              type: 'learn',
              title: 'Dictionaries store values by name',
              text: '<p>A dictionary keeps values under <em>keys</em>, like the columns of one row in a spreadsheet.</p>',
              code: `kebele = {"id": 12, "parks": 2}
print(kebele["parks"])
kebele["pop"] = 5400
print(kebele)`
            },
            {
              type: 'choice',
              q: 'What does <code>kebele["parks"]</code> give?',
              code: 'kebele = {"id": 12, "parks": 2}',
              mono: true,
              options: ['12', '2', '"parks"', 'KeyError'],
              answer: 1,
              why: 'The key "parks" points to the value 2.'
            },
            {
              type: 'fill',
              q: 'Store 5400 under the key <code>pop</code>.',
              template: `kebele = {"id": 12}
kebele[___] = 5400`,
              tokens: ['"pop"', 'pop', '.pop', '(pop)'],
              answer: ['"pop"'],
              why: 'Keys here are strings, so they need quotes.'
            },
            {
              type: 'code',
              q: 'Print how many trips were made on foot.',
              starter: `trips = {"car": 61, "bus": 9, "walk": 4}
`,
              expect: '4',
              hint: 'print(trips["walk"])',
              solution: `trips = {"car": 61, "bus": 9, "walk": 4}
print(trips["walk"])`
            }
          ]
        },
        {
          id: 'dp-filter',
          title: 'Averages and filters',
          steps: [
            {
              type: 'learn',
              title: 'Summaries in one line',
              text: '<p>An average is the total divided by the count. A <em>list comprehension</em> builds a new list from only the items that pass a test.</p>',
              code: `speeds = [28, 41, 35, 52]
print(sum(speeds) / len(speeds))
fast = [s for s in speeds if s > 35]
print(fast)`
            },
            {
              type: 'choice',
              q: 'What does this produce?',
              code: '[n for n in [3, 8, 1, 9] if n > 4]',
              mono: true,
              options: ['[8, 9]', '[3, 1]', '[3, 8, 1, 9]', '2'],
              answer: 0,
              why: 'Only 8 and 9 are bigger than 4.'
            },
            {
              type: 'order',
              q: 'Order the lines to print the average speed.',
              lines: ['speeds = [28, 35, 42, 31]', 'total = sum(speeds)', 'avg = total / len(speeds)', 'print(avg)'],
              why: 'Each line needs the value made by the line above it.'
            },
            {
              type: 'code',
              q: 'Print how many speeds are over 35.',
              starter: `speeds = [28, 41, 35, 52, 39, 30]
`,
              expect: '3',
              hint: 'Build the filtered list, then take its len().',
              solution: `speeds = [28, 41, 35, 52, 39, 30]
print(len([s for s in speeds if s > 35]))`
            }
          ]
        }
      ]
    },
    {
      title: 'Mini projects',
      lessons: [
        {
          id: 'dp-count',
          title: 'Counting categories',
          steps: [
            {
              type: 'learn',
              title: 'Tally with a dictionary',
              text: '<p>To count each category, loop and add 1 to its key. <code>.get(key, 0)</code> returns 0 the first time a key shows up.</p>',
              code: `modes = ["walk", "bus", "walk", "car"]
counts = {}
for m in modes:
    counts[m] = counts.get(m, 0) + 1
print(counts)`
            },
            {
              type: 'choice',
              q: 'What does this give?',
              code: '"a,b,c".split(",")',
              mono: true,
              options: ["['a', 'b', 'c']", "'abc'", "['a,b,c']", '3'],
              answer: 0,
              why: 'split() cuts the text at each comma and returns a list.'
            },
            {
              type: 'fill',
              q: 'Count each mode, starting from 0 for new ones.',
              template: 'counts[m] = counts.___(m, 0) + 1',
              tokens: ['get', 'find', 'count', 'key'],
              answer: ['get'],
              why: 'get(m, 0) gives the current count, or 0 if m is new.'
            },
            {
              type: 'code',
              q: 'Print how many trips were <code>walk</code>.',
              starter: `modes = ["walk", "bus", "walk", "car", "walk"]
`,
              expect: '3',
              hint: 'Lists have a .count() method.',
              solution: `modes = ["walk", "bus", "walk", "car", "walk"]
print(modes.count("walk"))`
            }
          ]
        },
        {
          id: 'dp-project',
          title: 'Street safety report',
          steps: [
            {
              type: 'learn',
              title: 'Rows as dictionaries',
              text: '<p>Data often arrives as a list of dictionaries, one per row. <code>max()</code> with a <code>key</code> finds the row with the biggest value. These numbers are made up for practice.</p>',
              code: `streets = [
    {"name": "Bole Road", "crashes": 14},
    {"name": "Churchill Avenue", "crashes": 21},
]
for s in streets:
    print(s["name"], s["crashes"])`
            },
            {
              type: 'choice',
              q: 'What does <code>max([4, 9, 2])</code> return?',
              mono: true,
              options: ['4', '9', '2', '3'],
              answer: 1,
              why: 'max() returns the largest value.'
            },
            {
              type: 'code',
              q: 'Print the name of the street with the most crashes.',
              starter: `streets = [
    {"name": "Bole Road", "crashes": 14},
    {"name": "Churchill Avenue", "crashes": 21},
    {"name": "Haile Gebrselassie Road", "crashes": 17},
]
`,
              expect: 'Churchill Avenue',
              hint: 'worst = max(streets, key=lambda s: s["crashes"]), then print(worst["name"])',
              solution: `streets = [
    {"name": "Bole Road", "crashes": 14},
    {"name": "Churchill Avenue", "crashes": 21},
    {"name": "Haile Gebrselassie Road", "crashes": 17},
]
worst = max(streets, key=lambda s: s["crashes"])
print(worst["name"])`
            },
            {
              type: 'code',
              q: 'Now print the total number of crashes across all streets.',
              starter: `streets = [
    {"name": "Bole Road", "crashes": 14},
    {"name": "Churchill Avenue", "crashes": 21},
    {"name": "Haile Gebrselassie Road", "crashes": 17},
]
`,
              expect: '52',
              hint: 'sum(s["crashes"] for s in streets)',
              solution: `streets = [
    {"name": "Bole Road", "crashes": 14},
    {"name": "Churchill Avenue", "crashes": 21},
    {"name": "Haile Gebrselassie Road", "crashes": 17},
]
print(sum(s["crashes"] for s in streets))`
            }
          ]
        }
      ]
    },
    {
      title: 'Cleaning data',
      lessons: [
        {
          id: 'dp-clean',
          title: 'Turning text into numbers',
          steps: [
            {
              type: 'learn',
              title: 'Data usually arrives as text',
              text: '<p>Files and forms give you text, often with extra spaces. <code>split</code> cuts it up, <code>strip</code> trims spaces, and <code>int()</code> and <code>float()</code> turn text into numbers.</p>',
              code: `row = " 42 , Adama ,  3.5 "
parts = [p.strip() for p in row.split(",")]
print(parts)
print(int(parts[0]) + 1, float(parts[2]) * 2)`
            },
            {
              type: 'choice',
              q: 'What does <code>int("7") + 1</code> give?',
              mono: true,
              options: ['8', '71', '"8"', 'An error'],
              answer: 0,
              why: 'int() turns the text "7" into the number 7 first.'
            },
            {
              type: 'fill',
              q: 'Remove the spaces around the city name.',
              template: 'city = " Hawassa ".___()',
              tokens: ['strip', 'trim', 'clean', 'cut'],
              answer: ['strip'],
              why: 'strip() removes spaces at both ends. (trim is the JavaScript word.)'
            },
            {
              type: 'code',
              q: 'The prices came in as text. Print their total as a number.',
              starter: `prices = ["40", " 55", "35 ", "60"]
`,
              hint: 'sum(int(p) for p in prices). int() ignores spaces at the ends.',
              solution: `prices = ["40", " 55", "35 ", "60"]
print(sum(int(p) for p in prices))`
            }
          ]
        },
        {
          id: 'dp-missing',
          title: 'Missing values',
          steps: [
            {
              type: 'learn',
              title: "Skip what you can't use",
              text: '<p>Real data has gaps: empty cells, "n/a", typos. Filter them out before calculating. <code>.isdigit()</code> is True only for text made of digits.</p>',
              code: `readings = ["12", "", "30", "n/a", "18"]
clean = [int(r) for r in readings if r.isdigit()]
print(clean)
print(sum(clean) / len(clean))`
            },
            {
              type: 'choice',
              q: 'What is <code>"n/a".isdigit()</code>?',
              mono: true,
              options: ['False', 'True', 'None', 'An error'],
              answer: 0,
              why: '"n/a" contains letters and a slash, so it isn\'t all digits.'
            },
            {
              type: 'code',
              q: 'Print the average of the valid rainfall readings, rounded to 1 decimal place.',
              starter: `rain = ["5", "", "12", "missing", "9", "0"]
`,
              hint: 'Keep readings where r.isdigit(), convert them with int(), then round(sum(...) / len(...), 1).',
              solution: `rain = ["5", "", "12", "missing", "9", "0"]
valid = [int(r) for r in rain if r.isdigit()]
print(round(sum(valid) / len(valid), 1))`
            }
          ]
        }
      ]
    },
    {
      title: 'Reading CSV data',
      lessons: [
        {
          id: 'dp-csv',
          title: 'CSV files',
          steps: [
            {
              type: 'learn',
              title: 'The most common data format',
              text: "<p>A CSV file is a table saved as text: one row per line, with values separated by commas. Python's <code>csv</code> module reads it. <code>DictReader</code> gives each row as a dictionary keyed by the column names. Here, <code>io.StringIO</code> lets text act like a file.</p>",
              code: `import csv, io
text = """city,seats
Adama,30
Jimma,40
"""
for row in csv.DictReader(io.StringIO(text)):
    print(row["city"], row["seats"])`
            },
            {
              type: 'choice',
              q: 'What does <code>DictReader</code> give you for each row?',
              options: [
                'A dictionary keyed by column name',
                'A list of numbers',
                'One long string',
                'Nothing until you call print'
              ],
              answer: 0,
              why: 'That\'s why you can write row["city"].'
            },
            {
              type: 'fill',
              q: 'Read the rows as dictionaries.',
              template: 'for row in csv.___(io.StringIO(text)):',
              tokens: ['DictReader', 'read', 'open', 'rows'],
              answer: ['DictReader'],
              why: 'csv.DictReader reads rows into dictionaries.'
            },
            {
              type: 'code',
              q: 'Print the total number of seats across all the cafes.',
              starter: `import csv, io
text = """name,city,seats
Abol,Addis Ababa,40
Tona,Hawassa,25
Kaffa,Jimma,30
"""
`,
              hint: 'Values from CSV are text, so wrap them in int() before adding.',
              solution: `import csv, io
text = """name,city,seats
Abol,Addis Ababa,40
Tona,Hawassa,25
Kaffa,Jimma,30
"""
print(sum(int(r["seats"]) for r in csv.DictReader(io.StringIO(text))))`
            }
          ]
        },
        {
          id: 'dp-groupby',
          title: 'Grouping rows',
          steps: [
            {
              type: 'learn',
              title: 'Totals and averages per group',
              text: '<p>To summarize by group, keep a dictionary with one entry per group. For averages, keep both a total and a count.</p>',
              code: `rows = [("Adama", 3), ("Jimma", 2), ("Adama", 4)]
totals, counts = {}, {}
for city, n in rows:
    totals[city] = totals.get(city, 0) + n
    counts[city] = counts.get(city, 0) + 1
for city in totals:
    print(city, totals[city] / counts[city])`
            },
            {
              type: 'choice',
              q: 'After this code, what is <code>totals["Adama"]</code>?',
              code: `totals = {}
for city, n in [("Adama", 3), ("Jimma", 2), ("Adama", 4)]:
    totals[city] = totals.get(city, 0) + n`,
              mono: true,
              options: ['7', '3', '4', '2'],
              answer: 0,
              why: 'Both Adama rows are added: 3 + 4.'
            },
            {
              type: 'code',
              q: 'Print the average rainfall for each city, sorted by city name, like <code>Adama: 22.5</code>.',
              starter: `rows = [("Jimma", 40), ("Adama", 20), ("Jimma", 50), ("Adama", 25), ("Jimma", 45)]
`,
              hint: 'Build totals and counts dictionaries, then loop over sorted(totals) and print(f"{city}: {totals[city] / counts[city]}")',
              solution: `rows = [("Jimma", 40), ("Adama", 20), ("Jimma", 50), ("Adama", 25), ("Jimma", 45)]
totals, counts = {}, {}
for city, n in rows:
    totals[city] = totals.get(city, 0) + n
    counts[city] = counts.get(city, 0) + 1
for city in sorted(totals):
    print(f"{city}: {totals[city] / counts[city]}")`
            }
          ]
        }
      ]
    },
    {
      title: 'Sorting and reports',
      lessons: [
        {
          id: 'dp-sort',
          title: 'Sorting records',
          steps: [
            {
              type: 'learn',
              title: 'Put the most important rows first',
              text: '<p><code>sorted</code> returns a new sorted list. <code>key=</code> says what to sort by, <code>reverse=True</code> puts the biggest first, and <code>[:3]</code> keeps the top three.</p>',
              code: `cafes = [{"name": "Abol", "seats": 40}, {"name": "Tona", "seats": 25}, {"name": "Kaffa", "seats": 30}]
for c in sorted(cafes, key=lambda c: c["seats"], reverse=True):
    print(c["name"], c["seats"])`
            },
            {
              type: 'choice',
              q: 'What does <code>sorted([3, 9, 1], reverse=True)</code> give?',
              mono: true,
              options: ['[9, 3, 1]', '[1, 3, 9]', '[3, 9, 1]', '9'],
              answer: 0,
              why: 'reverse=True sorts from biggest to smallest.'
            },
            {
              type: 'fill',
              q: 'Keep the 3 cafes with the most seats.',
              template: 'top = sorted(cafes, key=lambda c: c["seats"], ___=True)[:3]',
              tokens: ['reverse', 'desc', 'big', 'order'],
              answer: ['reverse'],
              why: 'reverse=True flips the order to biggest first.'
            },
            {
              type: 'code',
              q: 'Print the names of the 2 cafes with the most seats, one per line.',
              starter: `cafes = [
    {"name": "Abol", "seats": 40},
    {"name": "Tona", "seats": 25},
    {"name": "Buna Bet", "seats": 60},
    {"name": "Kaffa", "seats": 30},
]
`,
              hint: 'for c in sorted(cafes, key=lambda c: c["seats"], reverse=True)[:2]: print(c["name"])',
              solution: `cafes = [
    {"name": "Abol", "seats": 40},
    {"name": "Tona", "seats": 25},
    {"name": "Buna Bet", "seats": 60},
    {"name": "Kaffa", "seats": 30},
]
for c in sorted(cafes, key=lambda c: c["seats"], reverse=True)[:2]:
    print(c["name"])`
            }
          ]
        },
        {
          id: 'dp-format',
          title: 'Formatting numbers',
          steps: [
            {
              type: 'learn',
              title: 'Make reports easy to read',
              text: '<p>Inside an f-string, add formatting after a colon: <code>:.1f</code> keeps one decimal place, <code>:,</code> adds thousands separators, and <code>:&lt;10</code> pads text to 10 characters so columns line up.</p>',
              code: `print(f"{3.14159:.2f}")
print(f"{1234567:,}")
for name, n in [("Adama", 5), ("Hawassa", 12)]:
    print(f"{name:<10}{n:>4}")`
            },
            {
              type: 'choice',
              q: 'What does <code>f"{2/3:.1f}"</code> show?',
              mono: true,
              options: ['0.7', '0.6', '0.67', '0.666'],
              answer: 0,
              why: '2/3 is 0.666…, which rounds to 0.7 with one decimal place.'
            },
            {
              type: 'code',
              q: 'Print <code>Population: 5,704,000</code> using the variable and a thousands separator.',
              starter: `n = 5704000
`,
              hint: 'print(f"Population: {n:,}")',
              solution: `n = 5704000
print(f"Population: {n:,}")`
            }
          ]
        }
      ]
    },
    {
      title: 'pandas: tables in Python',
      lessons: [
        {
          id: 'dp-pandas',
          title: 'Your first DataFrame',
          steps: [
            {
              type: 'learn',
              title: 'pandas is the standard tool for data in Python',
              text: '<p>A pandas <code>DataFrame</code> is a table with named columns. You can pick a column and summarize it in one line. The first run downloads pandas into your browser, which takes a little while.</p>',
              code: `import pandas as pd
df = pd.DataFrame({
    "city": ["Adama", "Hawassa", "Jimma"],
    "seats": [30, 25, 40],
})
print(df)
print(df["seats"].mean())`
            },
            {
              type: 'choice',
              q: 'What does <code>df["seats"]</code> give you?',
              options: ['The seats column', 'The first row', 'The whole table', 'The column names'],
              answer: 0,
              why: 'Square brackets with a column name select that column.'
            },
            {
              type: 'fill',
              q: 'Show the first 2 rows.',
              template: 'print(df.___(2))',
              tokens: ['head', 'top', 'first', 'start'],
              answer: ['head'],
              why: 'head(n) shows the first n rows. tail(n) shows the last n.'
            },
            {
              type: 'code',
              q: 'Print the largest number of seats.',
              starter: `import pandas as pd
df = pd.DataFrame({
    "city": ["Adama", "Hawassa", "Jimma", "Gondar"],
    "seats": [30, 25, 40, 22],
})
`,
              hint: 'print(df["seats"].max())',
              solution: `import pandas as pd
df = pd.DataFrame({
    "city": ["Adama", "Hawassa", "Jimma", "Gondar"],
    "seats": [30, 25, 40, 22],
})
print(df["seats"].max())`
            }
          ]
        },
        {
          id: 'dp-pandas2',
          title: 'Filtering and grouping in pandas',
          steps: [
            {
              type: 'learn',
              title: "The moves you'll use every day",
              text: '<p>Filter rows with a condition in square brackets. <code>groupby</code> splits rows into groups so you can summarize each group.</p>',
              code: `import pandas as pd
orders = pd.DataFrame({
    "city": ["Adama", "Jimma", "Adama", "Gondar", "Jimma"],
    "cups": [3, 5, 4, 2, 6],
})
print(orders[orders["cups"] > 3])
print(orders.groupby("city")["cups"].sum())`
            },
            {
              type: 'choice',
              q: 'What does <code>groupby</code> do?',
              options: [
                'Splits rows into groups so you can summarize each one',
                'Sorts the columns',
                'Deletes duplicate rows',
                'Joins two tables'
              ],
              answer: 0,
              why: 'Usually you follow it with sum(), mean() or count().'
            },
            {
              type: 'code',
              q: 'Print the average number of cups for each city.',
              starter: `import pandas as pd
orders = pd.DataFrame({
    "city": ["Adama", "Jimma", "Adama", "Gondar", "Jimma"],
    "cups": [3, 5, 4, 2, 6],
})
`,
              hint: 'print(orders.groupby("city")["cups"].mean())',
              solution: `import pandas as pd
orders = pd.DataFrame({
    "city": ["Adama", "Jimma", "Adama", "Gondar", "Jimma"],
    "cups": [3, 5, 4, 2, 6],
})
print(orders.groupby("city")["cups"].mean())`
            }
          ]
        }
      ]
    },
    {
      title: 'Guided project',
      lessons: [
        {
          id: 'dp-rain-project',
          title: 'Rainfall report',
          project: true,
          steps: [
            {
              type: 'learn',
              title: 'Turn raw data into a report',
              text: "<p>You have rainfall readings for four cities over the rainy season. You'll read the CSV, clean it, total it by city, find the wettest month, and draw a text bar chart. Your code carries over from each step to the next.</p><p>The numbers are made up for practice. They are not real measurements.</p>"
            },
            {
              type: 'code',
              q: 'Step 1: Read the CSV text into a list called <code>rows</code> using <code>csv.DictReader</code>, and print how many rows there are.',
              starter: `# Rainfall report (made-up practice numbers)
import csv, io

data = """city,month,rain_mm
Addis Ababa,Jun,130
Addis Ababa,Jul,280
Addis Ababa,Aug,290
Bahir Dar,Jun,190
Bahir Dar,Jul,420
Bahir Dar,Aug,400
Dire Dawa,Jun,25
Dire Dawa,Jul,70
Dire Dawa,Aug,95
Hawassa,Jun,95
Hawassa,Jul,110
Hawassa,Aug,105
"""
`,
              hint: 'rows = list(csv.DictReader(io.StringIO(data))), then print(len(rows))',
              solution: `# Rainfall report (made-up practice numbers)
import csv, io

data = """city,month,rain_mm
Addis Ababa,Jun,130
Addis Ababa,Jul,280
Addis Ababa,Aug,290
Bahir Dar,Jun,190
Bahir Dar,Jul,420
Bahir Dar,Aug,400
Dire Dawa,Jun,25
Dire Dawa,Jul,70
Dire Dawa,Aug,95
Hawassa,Jun,95
Hawassa,Jul,110
Hawassa,Aug,105
"""

rows = list(csv.DictReader(io.StringIO(data)))
print(len(rows))
`
            },
            {
              type: 'code',
              carry: true,
              q: 'Step 2: Convert every <code>rain_mm</code> value to an integer, then print the total rainfall across all rows.',
              hint: 'for r in rows: r["rain_mm"] = int(r["rain_mm"]), then print(sum(r["rain_mm"] for r in rows))',
              solution: `# Rainfall report (made-up practice numbers)
import csv, io

data = """city,month,rain_mm
Addis Ababa,Jun,130
Addis Ababa,Jul,280
Addis Ababa,Aug,290
Bahir Dar,Jun,190
Bahir Dar,Jul,420
Bahir Dar,Aug,400
Dire Dawa,Jun,25
Dire Dawa,Jul,70
Dire Dawa,Aug,95
Hawassa,Jun,95
Hawassa,Jul,110
Hawassa,Aug,105
"""

rows = list(csv.DictReader(io.StringIO(data)))
print(len(rows))

for r in rows:
    r["rain_mm"] = int(r["rain_mm"])
print(sum(r["rain_mm"] for r in rows))
`
            },
            {
              type: 'code',
              carry: true,
              q: 'Step 3: Build a dictionary called <code>totals</code> with the total rain per city. Print one line per city in A–Z order, like <code>Addis Ababa: 700 mm</code>.',
              hint: 'totals[r["city"]] = totals.get(r["city"], 0) + r["rain_mm"], then loop over sorted(totals).',
              solution: `# Rainfall report (made-up practice numbers)
import csv, io

data = """city,month,rain_mm
Addis Ababa,Jun,130
Addis Ababa,Jul,280
Addis Ababa,Aug,290
Bahir Dar,Jun,190
Bahir Dar,Jul,420
Bahir Dar,Aug,400
Dire Dawa,Jun,25
Dire Dawa,Jul,70
Dire Dawa,Aug,95
Hawassa,Jun,95
Hawassa,Jul,110
Hawassa,Aug,105
"""

rows = list(csv.DictReader(io.StringIO(data)))
print(len(rows))

for r in rows:
    r["rain_mm"] = int(r["rain_mm"])
print(sum(r["rain_mm"] for r in rows))

totals = {}
for r in rows:
    totals[r["city"]] = totals.get(r["city"], 0) + r["rain_mm"]
for city in sorted(totals):
    print(f"{city}: {totals[city]} mm")
`
            },
            {
              type: 'code',
              carry: true,
              q: 'Step 4: Find the single wettest reading and print it like <code>Wettest: Bahir Dar in Jul (420 mm)</code>.',
              hint: 'wet = max(rows, key=lambda r: r["rain_mm"])',
              solution: `# Rainfall report (made-up practice numbers)
import csv, io

data = """city,month,rain_mm
Addis Ababa,Jun,130
Addis Ababa,Jul,280
Addis Ababa,Aug,290
Bahir Dar,Jun,190
Bahir Dar,Jul,420
Bahir Dar,Aug,400
Dire Dawa,Jun,25
Dire Dawa,Jul,70
Dire Dawa,Aug,95
Hawassa,Jun,95
Hawassa,Jul,110
Hawassa,Aug,105
"""

rows = list(csv.DictReader(io.StringIO(data)))
print(len(rows))

for r in rows:
    r["rain_mm"] = int(r["rain_mm"])
print(sum(r["rain_mm"] for r in rows))

totals = {}
for r in rows:
    totals[r["city"]] = totals.get(r["city"], 0) + r["rain_mm"]
for city in sorted(totals):
    print(f"{city}: {totals[city]} mm")

wet = max(rows, key=lambda r: r["rain_mm"])
print(f"Wettest: {wet['city']} in {wet['month']} ({wet['rain_mm']} mm)")
`
            },
            {
              type: 'code',
              carry: true,
              q: 'Step 5: Draw a bar chart with the wettest city first. Pad each city name to 12 characters, then print one <code>#</code> for every 50 mm (use <code>//</code>).',
              hint: 'for city in sorted(totals, key=totals.get, reverse=True): print(f"{city:<12}{\'#\' * (totals[city] // 50)}")',
              solution: `# Rainfall report (made-up practice numbers)
import csv, io

data = """city,month,rain_mm
Addis Ababa,Jun,130
Addis Ababa,Jul,280
Addis Ababa,Aug,290
Bahir Dar,Jun,190
Bahir Dar,Jul,420
Bahir Dar,Aug,400
Dire Dawa,Jun,25
Dire Dawa,Jul,70
Dire Dawa,Aug,95
Hawassa,Jun,95
Hawassa,Jul,110
Hawassa,Aug,105
"""

rows = list(csv.DictReader(io.StringIO(data)))
print(len(rows))

for r in rows:
    r["rain_mm"] = int(r["rain_mm"])
print(sum(r["rain_mm"] for r in rows))

totals = {}
for r in rows:
    totals[r["city"]] = totals.get(r["city"], 0) + r["rain_mm"]
for city in sorted(totals):
    print(f"{city}: {totals[city]} mm")

wet = max(rows, key=lambda r: r["rain_mm"])
print(f"Wettest: {wet['city']} in {wet['month']} ({wet['rain_mm']} mm)")

for city in sorted(totals, key=totals.get, reverse=True):
    print(f"{city:<12}{'#' * (totals[city] // 50)}")
`
            }
          ]
        }
      ]
    }
  ]
});
