// Course: SQL for Data (16 lessons, including the guided project).
// Step types and fields are explained in CONTRIBUTING.md. Check your changes with: npm run validate
window.TRACKS = window.TRACKS || [];
window.TRACKS.push({
  id: 'sql',
  lang: 'sql',
  name: { en: 'SQL for Data', am: 'SQL ለዳታ' },
  blurb: {
    en: 'Ask questions of tables of data. The coffee shops and orders in these lessons are made up for practice.',
    am: 'ከዳታ ሰንጠረዦች ጥያቄዎችን ይጠይቁ። በትምህርቶቹ ውስጥ ያሉት ቡና ቤቶች እና ትዕዛዞች ለልምምድ የተፈጠሩ ናቸው።'
  },
  setup: `CREATE TABLE cafes (id INTEGER PRIMARY KEY, name TEXT, city TEXT, seats INTEGER, opened INTEGER);
INSERT INTO cafes VALUES
 (1, 'Abol House', 'Addis Ababa', 40, 2015),
 (2, 'Tona Corner', 'Hawassa', 25, 2019),
 (3, 'Jebena Spot', 'Bahir Dar', 18, 2021),
 (4, 'Buna Bet', 'Addis Ababa', 60, 2012),
 (5, 'Kaffa Roots', 'Jimma', 30, 2018),
 (6, 'Lake View Buna', 'Hawassa', 35, 2020),
 (7, 'Fasil Cup', 'Gondar', 22, 2016),
 (8, 'Harar Brew', 'Dire Dawa', 28, 2017),
 (9, 'Sidamo Stop', 'Adama', NULL, 2023);
CREATE TABLE orders (id INTEGER PRIMARY KEY, cafe_id INTEGER, drink TEXT, price_birr INTEGER, qty INTEGER);
INSERT INTO orders VALUES
 (1, 1, 'buna', 40, 3), (2, 1, 'macchiato', 60, 2), (3, 2, 'buna', 35, 4),
 (4, 4, 'shai', 25, 5), (5, 4, 'buna', 45, 6), (6, 5, 'buna', 30, 2),
 (7, 3, 'macchiato', 55, 1), (8, 6, 'spris', 70, 2), (9, 7, 'buna', 35, 3),
 (10, 8, 'shai', 20, 4), (11, 2, 'macchiato', 50, 2), (12, 4, 'spris', 80, 1);`,
  units: [
    {
      title: 'Reading tables',
      lessons: [
        {
          id: 'sql-select',
          title: 'Your first query',
          steps: [
            {
              type: 'learn',
              title: 'SELECT picks columns, FROM picks the table',
              text: '<p>This database has a table called <code>cafes</code> with the columns id, name, city, seats and opened. A query asks for the columns you want, from the table you name, and ends with a semicolon.</p>',
              code: 'SELECT name, city FROM cafes;'
            },
            {
              type: 'choice',
              q: 'Which keyword says which table to read?',
              mono: true,
              options: ['SELECT', 'FROM', 'WHERE', 'TABLE'],
              answer: 1,
              why: 'FROM names the table. SELECT names the columns.'
            },
            {
              type: 'fill',
              q: 'Show every column of the table.',
              template: 'SELECT ___ FROM cafes;',
              tokens: ['*', 'all', 'every', '#'],
              answer: ['*'],
              why: 'The star means "all columns".'
            },
            {
              type: 'code',
              q: 'Show the <code>name</code> and <code>seats</code> of every cafe.',
              starter: `-- Write your query below
`,
              hint: 'SELECT name, seats FROM cafes;',
              solution: `-- Write your query below
SELECT name, seats FROM cafes;`
            }
          ]
        },
        {
          id: 'sql-where',
          title: 'Filtering with WHERE',
          steps: [
            {
              type: 'learn',
              title: 'WHERE keeps the rows that match',
              text: '<p>Add <code>WHERE</code> and a condition to keep only matching rows. Text goes in single quotes.</p>',
              code: "SELECT name, seats FROM cafes WHERE city = 'Hawassa';"
            },
            {
              type: 'choice',
              q: 'Which condition finds cafes with more than 30 seats?',
              mono: true,
              options: ['WHERE seats > 30', 'WHERE seats => 30', 'IF seats > 30', 'WHERE seats more 30'],
              answer: 0,
              why: 'SQL uses the same comparison signs as math: &gt;, &lt;, =, &gt;=, &lt;=.'
            },
            {
              type: 'order',
              q: 'Build a query for the names of cafes in Addis Ababa.',
              lines: ['SELECT name', 'FROM cafes', "WHERE city = 'Addis Ababa';"],
              why: 'The order is always SELECT, then FROM, then WHERE.'
            },
            {
              type: 'code',
              q: 'List the <code>name</code> of every cafe that opened after 2017.',
              starter: '',
              hint: 'Use WHERE opened > 2017',
              solution: 'SELECT name FROM cafes WHERE opened > 2017;'
            }
          ]
        },
        {
          id: 'sql-sort',
          title: 'Sorting and limiting',
          steps: [
            {
              type: 'learn',
              title: 'ORDER BY sorts, LIMIT cuts',
              text: '<p><code>ORDER BY</code> sorts the rows, smallest first. Add <code>DESC</code> for largest first. <code>LIMIT</code> keeps only the first few rows.</p>',
              code: `SELECT name, seats FROM cafes
ORDER BY seats DESC
LIMIT 3;`
            },
            {
              type: 'choice',
              q: 'What does <code>LIMIT 1</code> do?',
              options: ['Keeps only the first row', 'Sorts by one column', 'Deletes one row', 'Shows column 1'],
              answer: 0,
              why: 'LIMIT caps how many rows come back.'
            },
            {
              type: 'fill',
              q: 'Sort so the newest cafe comes first.',
              template: 'SELECT name FROM cafes ORDER BY opened ___;',
              tokens: ['DESC', 'ASC', 'DOWN', 'NEW'],
              answer: ['DESC'],
              why: 'DESC means descending: biggest year first.'
            },
            {
              type: 'code',
              q: 'Show the <code>name</code> and <code>city</code> of the 2 oldest cafes, oldest first.',
              starter: '',
              hint: 'ORDER BY opened, then LIMIT 2',
              solution: 'SELECT name, city FROM cafes ORDER BY opened LIMIT 2;'
            }
          ]
        }
      ]
    },
    {
      title: 'Summarizing',
      lessons: [
        {
          id: 'sql-agg',
          title: 'Counting and totals',
          steps: [
            {
              type: 'learn',
              title: 'Functions that summarize a column',
              text: '<p><code>COUNT</code>, <code>SUM</code>, <code>AVG</code>, <code>MIN</code> and <code>MAX</code> turn many rows into one answer. <code>AS</code> gives the result a name.</p>',
              code: 'SELECT COUNT(*) AS cafes, SUM(seats) AS total_seats FROM cafes;'
            },
            {
              type: 'choice',
              q: 'Which function finds the largest value?',
              mono: true,
              options: ['MAX', 'BIG', 'TOP', 'SUM'],
              answer: 0,
              why: 'MAX returns the largest value. MIN returns the smallest.'
            },
            {
              type: 'fill',
              q: 'Count the cafes in Addis Ababa.',
              template: "SELECT ___(*) FROM cafes WHERE city = 'Addis Ababa';",
              tokens: ['COUNT', 'SUM', 'LEN', 'NUM'],
              answer: ['COUNT'],
              why: 'COUNT(*) counts the rows that pass the WHERE filter.'
            },
            {
              type: 'code',
              q: 'The <code>orders</code> table has a <code>price_birr</code> column. Show the average price, rounded to 1 decimal place and named <code>avg_price</code>.',
              starter: '',
              hint: 'SELECT ROUND(AVG(price_birr), 1) AS avg_price FROM orders;',
              solution: 'SELECT ROUND(AVG(price_birr), 1) AS avg_price FROM orders;'
            }
          ]
        },
        {
          id: 'sql-group',
          title: 'GROUP BY',
          steps: [
            {
              type: 'learn',
              title: 'One summary per group',
              text: '<p><code>GROUP BY</code> splits the rows into groups and gives one result row per group.</p>',
              code: `SELECT city, COUNT(*) AS cafes
FROM cafes
GROUP BY city
ORDER BY cafes DESC, city;`
            },
            {
              type: 'choice',
              q: 'You want total seats for each city. Which clause do you need?',
              mono: true,
              options: ['GROUP BY city', 'ORDER BY city', 'WHERE city', 'LIMIT city'],
              answer: 0,
              why: 'GROUP BY makes one row per city, and SUM(seats) totals each one.'
            },
            {
              type: 'order',
              q: 'Build a query for total cups sold of each drink, most popular first.',
              lines: ['SELECT drink, SUM(qty) AS cups', 'FROM orders', 'GROUP BY drink', 'ORDER BY cups DESC;'],
              why: 'GROUP BY comes after FROM, and ORDER BY comes last.'
            },
            {
              type: 'code',
              q: 'For each drink, show the <code>drink</code> and its number of orders named <code>n</code>, sorted by drink name A to Z.',
              starter: '',
              hint: 'SELECT drink, COUNT(*) AS n FROM orders GROUP BY drink ORDER BY drink;',
              solution: 'SELECT drink, COUNT(*) AS n FROM orders GROUP BY drink ORDER BY drink;'
            }
          ]
        },
        {
          id: 'sql-join',
          title: 'Joining tables',
          steps: [
            {
              type: 'learn',
              title: 'JOIN connects tables with a shared key',
              text: '<p>Each order has a <code>cafe_id</code> that matches an <code>id</code> in the cafes table. <code>JOIN ... ON</code> lines them up so you can use columns from both.</p>',
              code: `SELECT cafes.name, orders.drink, orders.qty
FROM orders
JOIN cafes ON orders.cafe_id = cafes.id
ORDER BY orders.id
LIMIT 4;`
            },
            {
              type: 'choice',
              q: 'Which column links an order to its cafe?',
              mono: true,
              options: ['orders.cafe_id', 'orders.id', 'cafes.seats', 'orders.drink'],
              answer: 0,
              why: 'orders.cafe_id holds the id of the cafe that made the sale.'
            },
            {
              type: 'fill',
              q: 'Finish the join.',
              template: `SELECT cafes.city, orders.drink
FROM orders
JOIN cafes ___ orders.cafe_id = cafes.id;`,
              tokens: ['ON', 'WITH', 'USING', 'WHERE'],
              answer: ['ON'],
              why: 'ON gives the rule for matching rows.'
            },
            {
              type: 'code',
              q: 'Show total cups sold (the sum of <code>qty</code>) in each city, as <code>city</code> and <code>cups</code>, biggest first.',
              starter: '',
              hint: 'JOIN the tables, GROUP BY cafes.city, then ORDER BY cups DESC.',
              solution: `SELECT cafes.city, SUM(orders.qty) AS cups
FROM orders
JOIN cafes ON orders.cafe_id = cafes.id
GROUP BY cafes.city
ORDER BY cups DESC;`
            }
          ]
        }
      ]
    },
    {
      title: 'Better filters',
      lessons: [
        {
          id: 'sql-andor',
          title: 'AND, OR, IN and BETWEEN',
          steps: [
            {
              type: 'learn',
              title: 'Combine conditions',
              text: '<p><code>AND</code> needs both conditions to be true, and <code>OR</code> needs either one. <code>IN (...)</code> matches any value in a list, and <code>BETWEEN a AND b</code> includes both ends.</p>',
              code: `SELECT name, city, seats FROM cafes
WHERE city IN ('Hawassa', 'Jimma') AND seats >= 30;`
            },
            {
              type: 'choice',
              q: 'Which finds cafes in Adama or Jimma?',
              mono: true,
              options: [
                "WHERE city IN ('Adama', 'Jimma')",
                "WHERE city = 'Adama', 'Jimma'",
                "WHERE city AND ('Adama', 'Jimma')",
                "WHERE city LIKE 'Adama Jimma'"
              ],
              answer: 0,
              why: 'IN checks against a list of values.'
            },
            {
              type: 'fill',
              q: 'Find cafes that opened from 2015 to 2019.',
              template: 'SELECT name FROM cafes WHERE opened ___ 2015 AND 2019;',
              tokens: ['BETWEEN', 'FROM', 'IN', 'TO'],
              answer: ['BETWEEN'],
              why: 'BETWEEN includes both 2015 and 2019.'
            },
            {
              type: 'code',
              q: 'List the <code>name</code> of cafes in Addis Ababa or Hawassa that have at least 30 seats, sorted by name.',
              starter: '',
              hint: "WHERE city IN ('Addis Ababa', 'Hawassa') AND seats >= 30 ORDER BY name",
              solution: `SELECT name FROM cafes
WHERE city IN ('Addis Ababa', 'Hawassa') AND seats >= 30
ORDER BY name;`
            }
          ]
        },
        {
          id: 'sql-like',
          title: 'Text patterns and NULL',
          steps: [
            {
              type: 'learn',
              title: 'Partial matches and missing values',
              text: '<p><code>LIKE</code> matches patterns: <code>%</code> stands for any text. <code>NULL</code> means a value is unknown. One cafe in this table has no seat count yet. Check for it with <code>IS NULL</code>.</p>',
              code: `SELECT name FROM cafes WHERE name LIKE '%Buna%';
SELECT name, seats FROM cafes WHERE seats IS NULL;`
            },
            {
              type: 'choice',
              q: 'Why write <code>IS NULL</code> instead of <code>= NULL</code>?',
              options: [
                'NULL means unknown, so = NULL never matches anything',
                'They do the same thing',
                '= NULL is slower',
                'IS NULL also finds zeros'
              ],
              answer: 0,
              why: 'Comparing anything to an unknown value gives an unknown result, so the row is never matched.'
            },
            {
              type: 'code',
              q: 'List the <code>name</code> of every cafe whose name ends in <code>Cup</code>.',
              starter: '',
              hint: "WHERE name LIKE '%Cup'",
              solution: "SELECT name FROM cafes WHERE name LIKE '%Cup';"
            }
          ]
        },
        {
          id: 'sql-case',
          title: 'CASE: labels from rules',
          steps: [
            {
              type: 'learn',
              title: 'Make a new column from conditions',
              text: '<p><code>CASE</code> checks conditions in order and returns the first match. <code>ELSE</code> covers everything else.</p>',
              code: `SELECT name, seats,
  CASE WHEN seats >= 40 THEN 'large'
       WHEN seats >= 25 THEN 'medium'
       ELSE 'small' END AS size
FROM cafes
WHERE seats IS NOT NULL;`
            },
            {
              type: 'choice',
              q: 'In a CASE, what does <code>ELSE</code> do?',
              options: ['Gives a value when no WHEN matches', 'Ends the query', 'Filters out rows', 'Sorts the result'],
              answer: 0,
              why: 'Without ELSE, rows that match no WHEN get NULL.'
            },
            {
              type: 'code',
              q: 'For every order, show <code>id</code>, <code>drink</code>, <code>price_birr</code> and a column <code>band</code>: <code>high</code> when the price is 50 or more, otherwise <code>low</code>. Sort by id.',
              starter: '',
              hint: "CASE WHEN price_birr >= 50 THEN 'high' ELSE 'low' END AS band",
              solution: `SELECT id, drink, price_birr,
  CASE WHEN price_birr >= 50 THEN 'high' ELSE 'low' END AS band
FROM orders
ORDER BY id;`
            }
          ]
        }
      ]
    },
    {
      title: 'Changing data',
      lessons: [
        {
          id: 'sql-insert',
          title: 'Adding rows',
          steps: [
            {
              type: 'learn',
              title: 'INSERT puts new rows in a table',
              text: '<p>Name the columns, then give the values in the same order. You can run several statements, separated by semicolons. Your changes only last for one run, so practice freely.</p>',
              code: `INSERT INTO cafes (id, name, city, seats, opened)
VALUES (20, 'Wolkite Buna', 'Wolkite', 24, 2025);
SELECT COUNT(*) AS cafes FROM cafes;`
            },
            {
              type: 'fill',
              q: 'Complete the statement.',
              template: "INSERT ___ cafes (id, name, city) VALUES (21, 'Axum Cup', 'Axum');",
              tokens: ['INTO', 'TO', 'IN', 'AT'],
              answer: ['INTO'],
              why: 'The phrase is always INSERT INTO.'
            },
            {
              type: 'code',
              q: 'Add a cafe with id 10, name <code>Axum Cup</code>, city <code>Axum</code>, 26 seats, opened 2024. Then show the <code>name</code> and <code>city</code> of every cafe that opened in 2024.',
              starter: '',
              hint: "INSERT INTO cafes (id, name, city, seats, opened) VALUES (10, 'Axum Cup', 'Axum', 26, 2024); then SELECT ... WHERE opened = 2024;",
              solution: `INSERT INTO cafes (id, name, city, seats, opened) VALUES (10, 'Axum Cup', 'Axum', 26, 2024);
SELECT name, city FROM cafes WHERE opened = 2024;`
            }
          ]
        },
        {
          id: 'sql-update',
          title: 'UPDATE and DELETE',
          steps: [
            {
              type: 'learn',
              title: 'Change and remove rows',
              text: '<p><code>UPDATE ... SET</code> changes values, and <code>DELETE FROM</code> removes rows. Always add a <code>WHERE</code> clause, or every row is affected.</p>',
              code: `UPDATE cafes SET seats = 45 WHERE id = 1;
DELETE FROM orders WHERE qty < 2;
SELECT name, seats FROM cafes WHERE id = 1;
SELECT COUNT(*) AS orders_left FROM orders;`
            },
            {
              type: 'choice',
              q: 'What happens if you run <code>UPDATE cafes SET seats = 0;</code> with no WHERE?',
              options: ['Every cafe gets 0 seats', 'Nothing changes', 'Only the first cafe changes', 'You get an error'],
              answer: 0,
              why: 'Without WHERE, the change applies to every row, so double-check before running.'
            },
            {
              type: 'code',
              q: 'Sidamo Stop now has 24 seats. Update it, then show the <code>name</code> and <code>seats</code> of every cafe in Adama.',
              starter: '',
              hint: "UPDATE cafes SET seats = 24 WHERE name = 'Sidamo Stop'; then SELECT ... WHERE city = 'Adama';",
              solution: `UPDATE cafes SET seats = 24 WHERE name = 'Sidamo Stop';
SELECT name, seats FROM cafes WHERE city = 'Adama';`
            }
          ]
        },
        {
          id: 'sql-create',
          title: 'Creating tables',
          steps: [
            {
              type: 'learn',
              title: 'Design your own table',
              text: '<p><code>CREATE TABLE</code> names the columns and their types. A <code>PRIMARY KEY</code> uniquely identifies each row.</p>',
              code: `CREATE TABLE drinks (name TEXT PRIMARY KEY, hot INTEGER);
INSERT INTO drinks VALUES ('buna', 1), ('spris', 0);
SELECT * FROM drinks;`
            },
            {
              type: 'choice',
              q: 'What does <code>PRIMARY KEY</code> mean?',
              options: [
                'Each value is unique and identifies its row',
                'The column is kept sorted',
                'The column may be left empty',
                'It must be the first column'
              ],
              answer: 0,
              why: "It's how other tables point to a row, just like orders.cafe_id points to cafes.id."
            },
            {
              type: 'code',
              q: "Create a table <code>staff</code> with <code>id</code> (INTEGER PRIMARY KEY), <code>name</code> (TEXT) and <code>cafe_id</code> (INTEGER). Add Meron at cafe 1 (id 1) and Abel at cafe 4 (id 2). Then show each staff name with their cafe's name, sorted by staff id.",
              starter: '',
              hint: "CREATE TABLE, then INSERT INTO staff VALUES (1, 'Meron', 1), (2, 'Abel', 4); then JOIN cafes ON staff.cafe_id = cafes.id",
              solution: `CREATE TABLE staff (id INTEGER PRIMARY KEY, name TEXT, cafe_id INTEGER);
INSERT INTO staff VALUES (1, 'Meron', 1), (2, 'Abel', 4);
SELECT staff.name, cafes.name AS cafe
FROM staff
JOIN cafes ON staff.cafe_id = cafes.id
ORDER BY staff.id;`
            }
          ]
        }
      ]
    },
    {
      title: 'Advanced queries',
      lessons: [
        {
          id: 'sql-having',
          title: 'HAVING',
          steps: [
            {
              type: 'learn',
              title: 'Filter groups, not rows',
              text: '<p><code>WHERE</code> filters rows before grouping. <code>HAVING</code> filters the groups afterwards, so it can use totals and counts.</p>',
              code: `SELECT city, COUNT(*) AS n
FROM cafes
GROUP BY city
HAVING n > 1;`
            },
            {
              type: 'choice',
              q: "What's the difference between WHERE and HAVING?",
              options: [
                'WHERE filters rows; HAVING filters groups',
                'They are the same',
                'HAVING runs before WHERE',
                'WHERE only works with numbers'
              ],
              answer: 0,
              why: 'Use HAVING when the condition uses COUNT, SUM or another summary.'
            },
            {
              type: 'code',
              q: 'Show each <code>drink</code> with total <code>qty</code> named <code>total</code>, keeping only drinks with a total above 5, biggest first.',
              starter: '',
              hint: 'GROUP BY drink HAVING total > 5 ORDER BY total DESC',
              solution: `SELECT drink, SUM(qty) AS total
FROM orders
GROUP BY drink
HAVING total > 5
ORDER BY total DESC;`
            }
          ]
        },
        {
          id: 'sql-sub',
          title: 'Subqueries',
          steps: [
            {
              type: 'learn',
              title: 'A query inside a query',
              text: '<p>A subquery in parentheses runs first, and its answer is used by the outer query. Here, it finds the average first.</p>',
              code: `SELECT name, seats FROM cafes
WHERE seats > (SELECT AVG(seats) FROM cafes)
ORDER BY seats DESC;`
            },
            {
              type: 'choice',
              q: 'In the example, which part runs first?',
              mono: true,
              options: [
                'SELECT AVG(seats) FROM cafes',
                'SELECT name, seats',
                'ORDER BY seats DESC',
                'They all run at the same time'
              ],
              answer: 0,
              why: 'The outer query needs the average before it can compare.'
            },
            {
              type: 'code',
              q: 'Show the <code>id</code>, <code>drink</code> and <code>price_birr</code> of orders priced above the average price, most expensive first.',
              starter: '',
              hint: 'WHERE price_birr > (SELECT AVG(price_birr) FROM orders)',
              solution: `SELECT id, drink, price_birr FROM orders
WHERE price_birr > (SELECT AVG(price_birr) FROM orders)
ORDER BY price_birr DESC;`
            }
          ]
        },
        {
          id: 'sql-left',
          title: 'LEFT JOIN',
          steps: [
            {
              type: 'learn',
              title: 'Keep rows that have no match',
              text: "<p>A normal <code>JOIN</code> drops rows that have no match. <code>LEFT JOIN</code> keeps every row from the first table and fills the gaps with NULL. That makes it good for finding what's missing.</p>",
              code: `SELECT cafes.name, COUNT(orders.id) AS n
FROM cafes
LEFT JOIN orders ON orders.cafe_id = cafes.id
GROUP BY cafes.id
ORDER BY n DESC, cafes.name;`
            },
            {
              type: 'choice',
              q: 'What does LEFT JOIN keep?',
              options: [
                'Every row of the first table, even without a match',
                'Only rows that match',
                "Only rows that don't match",
                'Every row of both tables'
              ],
              answer: 0,
              why: 'Cafes without orders still show up, with a count of 0.'
            },
            {
              type: 'code',
              q: 'List the <code>name</code> of every cafe that has no orders.',
              starter: '',
              hint: 'LEFT JOIN orders, then WHERE orders.id IS NULL',
              solution: `SELECT cafes.name
FROM cafes
LEFT JOIN orders ON orders.cafe_id = cafes.id
WHERE orders.id IS NULL;`
            }
          ]
        }
      ]
    },
    {
      title: 'Guided project',
      lessons: [
        {
          id: 'sql-project',
          title: 'Cafe chain report',
          project: true,
          steps: [
            {
              type: 'learn',
              title: "Answer the owner's questions",
              text: '<p>The owner of these cafes wants a sales report. Each step is one question, answered with one query, and each builds on skills from the course: calculations, joins, grouping, HAVING and subqueries.</p><p>Revenue for an order is <code>price_birr × qty</code>. All the data is made up for practice.</p>'
            },
            {
              type: 'code',
              q: "Step 1: Show each order's <code>id</code>, <code>drink</code> and its <code>revenue</code>, sorted by id.",
              starter: `-- Cafe chain report
`,
              hint: 'SELECT id, drink, price_birr * qty AS revenue FROM orders ORDER BY id;',
              solution: `-- Cafe chain report
SELECT id, drink, price_birr * qty AS revenue
FROM orders
ORDER BY id;`
            },
            {
              type: 'code',
              q: "Step 2: Show each cafe's <code>name</code> and total <code>revenue</code>, biggest first. Break ties by cafe name, A to Z. Leave out cafes with no orders.",
              starter: '',
              hint: 'JOIN cafes, GROUP BY cafes.id, SUM(orders.price_birr * orders.qty) AS revenue, then ORDER BY revenue DESC, cafes.name',
              solution: `SELECT cafes.name, SUM(orders.price_birr * orders.qty) AS revenue
FROM orders
JOIN cafes ON orders.cafe_id = cafes.id
GROUP BY cafes.id
ORDER BY revenue DESC, cafes.name;`
            },
            {
              type: 'code',
              q: 'Step 3: Show <code>city</code> and <code>revenue</code> for cities that earned more than 300 birr, biggest first.',
              starter: '',
              hint: 'GROUP BY cafes.city HAVING revenue > 300',
              solution: `SELECT cafes.city, SUM(orders.price_birr * orders.qty) AS revenue
FROM orders
JOIN cafes ON orders.cafe_id = cafes.id
GROUP BY cafes.city
HAVING revenue > 300
ORDER BY revenue DESC;`
            },
            {
              type: 'code',
              q: 'Step 4: Which drink sold the most cups? Show <code>drink</code> and <code>cups</code> for the top drink only.',
              starter: '',
              hint: 'GROUP BY drink, ORDER BY cups DESC, LIMIT 1',
              solution: `SELECT drink, SUM(qty) AS cups
FROM orders
GROUP BY drink
ORDER BY cups DESC
LIMIT 1;`
            },
            {
              type: 'code',
              q: 'Step 5: Make a one-row summary with three columns: <code>cafes</code> (number of cafes), <code>orders</code> (number of orders) and <code>revenue</code> (total revenue).',
              starter: '',
              hint: 'SELECT (SELECT COUNT(*) FROM cafes) AS cafes, (SELECT COUNT(*) FROM orders) AS orders, (SELECT SUM(price_birr * qty) FROM orders) AS revenue;',
              solution: `SELECT
  (SELECT COUNT(*) FROM cafes) AS cafes,
  (SELECT COUNT(*) FROM orders) AS orders,
  (SELECT SUM(price_birr * qty) FROM orders) AS revenue;`
            }
          ]
        }
      ]
    }
  ]
});
