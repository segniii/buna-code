// Course: R for Data (11 lessons, including the guided project).
// Step types and fields are explained in CONTRIBUTING.md. Check your changes with: npm run validate
window.TRACKS = window.TRACKS || [];
window.TRACKS.push({
  id: 'r',
  lang: 'r',
  name: { en: 'R for Data', am: 'R ለዳታ' },
  blurb: {
    en: 'The language statisticians love: vectors, summaries and data frames. Practice numbers are made up.',
    am: 'የስታቲስቲክስ ባለሙያዎች ቋንቋ፦ ቬክተሮች፣ ማጠቃለያዎች እና ዳታ ፍሬሞች። የልምምድ ቁጥሮቹ ምናባዊ ናቸው።'
  },
  units: [
    {
      title: 'R basics',
      lessons: [
        {
          id: 'r-vectors',
          title: 'Values and vectors',
          steps: [
            {
              type: 'learn',
              title: 'R answers every line',
              text: '<p>Type a calculation or a name and R prints its value. <code>&lt;-</code> stores a value, and <code>c()</code> combines values into a <em>vector</em>. The <code>[1]</code> in the output means "this line starts at item 1".</p>',
              code: `5 + 3
city <- "Adama"
city
c(12, 7, 30)`
            },
            {
              type: 'choice',
              q: 'Which arrow stores a value in R?',
              mono: true,
              options: ['<-', '->>', '=>', '::'],
              answer: 0,
              why: "<code>&lt;-</code> is R's assignment arrow. <code>=</code> also works, but most R code uses the arrow."
            },
            {
              type: 'choice',
              q: 'What does this print?',
              code: `x <- c(2, 4, 6)
x * 10`,
              mono: true,
              options: ['[1] 20 40 60', '[1] 60', '[1] 2 4 6 10', 'An error'],
              answer: 0,
              why: 'R does math on every item of a vector at once. This is called vectorization.'
            },
            {
              type: 'fill',
              q: 'Combine three temperatures into one vector.',
              template: 'temps <- ___(24, 27, 22)',
              tokens: ['c', 'list', 'vec', 'add'],
              answer: ['c'],
              why: '<code>c()</code> stands for combine.'
            },
            {
              type: 'code',
              q: 'Make a vector called <code>rain</code> holding 12, 0 and 7, then show its sum.',
              starter: `# Write your code below
`,
              hint: 'rain <- c(12, 0, 7) on one line, then sum(rain) on the next.',
              solution: `# Write your code below
rain <- c(12, 0, 7)
sum(rain)`
            }
          ]
        },
        {
          id: 'r-stats',
          title: 'Quick statistics',
          steps: [
            {
              type: 'learn',
              title: 'Summaries in one word',
              text: '<p><code>mean()</code>, <code>median()</code>, <code>max()</code>, <code>min()</code> and <code>length()</code> each summarize a vector in one step.</p>',
              code: `prices <- c(40, 60, 35, 45)
mean(prices)
max(prices)
length(prices)`
            },
            {
              type: 'choice',
              q: 'What does <code>mean(c(2, 4, 9))</code> print?',
              mono: true,
              options: ['[1] 5', '[1] 4', '[1] 15', '[1] 9'],
              answer: 0,
              why: '2 + 4 + 9 = 15, and 15 divided by 3 values is 5.'
            },
            {
              type: 'order',
              q: 'Order the lines to show the rounded average step count.',
              lines: ['steps <- c(4200, 6100, 5300)', 'avg <- mean(steps)', 'round(avg)'],
              why: 'Each line uses the value made by the line above it.'
            },
            {
              type: 'code',
              q: 'Show how many values in <code>scores</code> are above 70.',
              starter: `scores <- c(65, 88, 72, 50, 91)
`,
              hint: 'scores > 70 gives TRUE or FALSE for each value. sum() counts the TRUEs.',
              solution: `scores <- c(65, 88, 72, 50, 91)
sum(scores > 70)`
            }
          ]
        }
      ]
    },
    {
      title: 'Data frames',
      lessons: [
        {
          id: 'r-df',
          title: 'Tables in R',
          steps: [
            {
              type: 'learn',
              title: 'A data frame is a table',
              text: '<p>Each column of a data frame is a vector. Use <code>$</code> to pick one column by name.</p>',
              code: `cafes <- data.frame(
  city = c("Adama", "Hawassa", "Jimma"),
  seats = c(30, 25, 40)
)
cafes
cafes$seats`
            },
            {
              type: 'choice',
              q: 'How do you get the <code>city</code> column?',
              mono: true,
              options: ['cafes$city', 'cafes.city', 'cafes->city', 'city(cafes)'],
              answer: 0,
              why: 'The dollar sign picks a column by name.'
            },
            {
              type: 'fill',
              q: 'Count the rows in the table.',
              template: '___(cafes)',
              tokens: ['nrow', 'length', 'rows', 'count'],
              answer: ['nrow'],
              why: '<code>nrow()</code> counts rows. On a data frame, <code>length()</code> counts columns instead.'
            },
            {
              type: 'code',
              q: 'Show the total number of seats across all cafes.',
              starter: `cafes <- data.frame(
  city = c("Adama", "Hawassa", "Jimma"),
  seats = c(30, 25, 40)
)
`,
              hint: 'sum() of the seats column: sum(cafes$seats)',
              solution: `cafes <- data.frame(
  city = c("Adama", "Hawassa", "Jimma"),
  seats = c(30, 25, 40)
)
sum(cafes$seats)`
            }
          ]
        },
        {
          id: 'r-filter',
          title: 'Filtering rows',
          steps: [
            {
              type: 'learn',
              title: 'Keep only the rows you want',
              text: '<p>Inside square brackets, the part before the comma picks rows and the part after picks columns. Leave a part empty to keep everything.</p>',
              code: `cafes <- data.frame(
  city = c("Adama", "Hawassa", "Jimma"),
  seats = c(30, 25, 40)
)
cafes[cafes$seats > 28, ]`
            },
            {
              type: 'choice',
              q: 'In <code>cafes[cafes$seats > 28, ]</code>, what does the empty spot after the comma mean?',
              options: ['Keep all columns', 'Keep no columns', 'Delete those rows', 'Sort the rows'],
              answer: 0,
              why: 'An empty spot means "no filter", so every column stays.'
            },
            {
              type: 'code',
              q: 'Show the cities of cafes with fewer than 35 seats.',
              starter: `cafes <- data.frame(
  city = c("Adama", "Hawassa", "Jimma"),
  seats = c(30, 25, 40)
)
`,
              hint: 'cafes$city[cafes$seats < 35]',
              solution: `cafes <- data.frame(
  city = c("Adama", "Hawassa", "Jimma"),
  seats = c(30, 25, 40)
)
cafes$city[cafes$seats < 35]`
            },
            {
              type: 'code',
              q: 'Show the average number of seats, rounded to 1 decimal place.',
              starter: `cafes <- data.frame(
  city = c("Adama", "Hawassa", "Jimma"),
  seats = c(30, 25, 40)
)
`,
              hint: 'round(mean(cafes$seats), 1)',
              solution: `cafes <- data.frame(
  city = c("Adama", "Hawassa", "Jimma"),
  seats = c(30, 25, 40)
)
round(mean(cafes$seats), 1)`
            }
          ]
        }
      ]
    },
    {
      title: 'Logic and loops',
      lessons: [
        {
          id: 'r-if',
          title: 'if, else and ifelse',
          steps: [
            {
              type: 'learn',
              title: 'Make decisions',
              text: '<p><code>if</code> checks one condition. <code>ifelse()</code> checks a whole vector at once and returns one answer per item. <code>%%</code> gives the remainder after division.</p>',
              code: `temp <- 28
if (temp > 25) {
  print("hot")
} else {
  print("mild")
}
ifelse(c(20, 30) > 25, "hot", "mild")
7 %% 2`
            },
            {
              type: 'choice',
              q: 'What does <code>ifelse(c(1, 5) > 3, "big", "small")</code> show?',
              mono: true,
              options: ['[1] "small" "big"', '[1] "big"', '[1] "big" "small"', '[1] FALSE TRUE'],
              answer: 0,
              why: 'Each item gets its own answer: 1 is small, 5 is big.'
            },
            {
              type: 'fill',
              q: 'Complete the condition.',
              template: `___ (score >= 60) {
  print("pass")
}`,
              tokens: ['if', 'when', 'case', 'while'],
              answer: ['if'],
              why: 'R uses if, just like Python and JavaScript.'
            },
            {
              type: 'code',
              q: 'Show <code>"odd"</code> if <code>x</code> is odd and <code>"even"</code> if it\'s even.',
              starter: `x <- 7
`,
              hint: 'ifelse(x %% 2 == 0, "even", "odd")',
              solution: `x <- 7
ifelse(x %% 2 == 0, "even", "odd")`
            }
          ]
        },
        {
          id: 'r-loops',
          title: 'for loops',
          steps: [
            {
              type: 'learn',
              title: 'Repeat for each item',
              text: '<p>A <code>for</code> loop runs once per item in a vector. <code>cat()</code> prints plainly without the <code>[1]</code>, and <code>"\\n"</code> starts a new line.</p>',
              code: `for (city in c("Adama", "Gondar")) {
  cat("Hello,", city, "\\n")
}`
            },
            {
              type: 'choice',
              q: 'How many times does <code>for (i in 1:4)</code> run?',
              mono: true,
              options: ['4', '3', '5', '1'],
              answer: 0,
              why: '1:4 is the vector 1, 2, 3, 4.'
            },
            {
              type: 'order',
              q: 'Build a program that prints <code>[1] 10</code>.',
              lines: ['total <- 0', 'for (n in c(3, 5, 2)) {', '  total <- total + n', '}', 'print(total)'],
              why: 'Start at 0, add each number inside the loop, and print after it ends.'
            },
            {
              type: 'code',
              q: 'Use a loop to fill a vector called <code>sq</code> with the squares of 1 to 5, then show <code>sq</code>.',
              starter: `sq <- c()
`,
              hint: 'for (n in 1:5) { sq <- c(sq, n^2) }, then sq on its own line',
              solution: `sq <- c()
for (n in 1:5) {
  sq <- c(sq, n^2)
}
sq`
            }
          ]
        }
      ]
    },
    {
      title: 'Functions',
      lessons: [
        {
          id: 'r-func',
          title: 'Writing functions',
          steps: [
            {
              type: 'learn',
              title: 'Package up your work',
              text: '<p>In R, <code>function()</code> creates a function, and you store it with <code>&lt;-</code>. The last value in its body is returned automatically. Parameters can have defaults.</p>',
              code: `area <- function(w, h = 1) {
  w * h
}
area(3, 4)
area(5)`
            },
            {
              type: 'choice',
              q: 'What does this show?',
              code: `f <- function(x) x + 1
f(4)`,
              mono: true,
              options: ['[1] 5', '[1] 4', '[1] "x + 1"', 'NULL'],
              answer: 0,
              why: 'f returns 4 + 1.'
            },
            {
              type: 'fill',
              q: 'Create the function.',
              template: `double <- ___(n) {
  n * 2
}`,
              tokens: ['function', 'def', 'fn', 'func'],
              answer: ['function'],
              why: 'R spells it out in full: function.'
            },
            {
              type: 'code',
              q: 'Write <code>teff_cost(kg, price = 120)</code>, which returns the cost in birr of buying <code>kg</code> kilograms of teff. Then show <code>teff_cost(25)</code>. (The price is made up.)',
              starter: '',
              hint: 'teff_cost <- function(kg, price = 120) { kg * price }, then teff_cost(25)',
              solution: `teff_cost <- function(kg, price = 120) {
  kg * price
}
teff_cost(25)`
            }
          ]
        },
        {
          id: 'r-apply',
          title: 'Vectorized thinking',
          steps: [
            {
              type: 'learn',
              title: 'Let R do the looping',
              text: "<p>Most R functions already work on a whole vector at once. When one doesn't, <code>sapply()</code> applies it to every item for you.</p>",
              code: `sqrt(c(1, 4, 9))
nchar(c("buna", "shai"))
sapply(1:3, function(n) n * 10)`
            },
            {
              type: 'choice',
              q: 'What does <code>sapply(1:3, function(n) n * 10)</code> show?',
              mono: true,
              options: ['[1] 10 20 30', '[1] 60', '[1] 1 2 3', '[1] 10'],
              answer: 0,
              why: 'The function runs once for each of 1, 2 and 3.'
            },
            {
              type: 'code',
              q: 'Show how many characters each word has.',
              starter: `words <- c("buna", "shai", "spris")
`,
              hint: 'nchar() works on the whole vector: nchar(words)',
              solution: `words <- c("buna", "shai", "spris")
nchar(words)`
            }
          ]
        }
      ]
    },
    {
      title: 'Data frame skills',
      lessons: [
        {
          id: 'r-newcol',
          title: 'New columns and sorting',
          steps: [
            {
              type: 'learn',
              title: 'Calculate and rank',
              text: '<p>Assign to a new <code>$</code> name to add a column. <code>order()</code> gives the row positions in sorted order, and a minus sign sorts from biggest to smallest.</p>',
              code: `cafes <- data.frame(
  name = c("Abol", "Tona", "Jebena", "Kaffa"),
  city = c("Addis Ababa", "Hawassa", "Bahir Dar", "Jimma"),
  price = c(40, 35, 55, 30),
  cups = c(120, 90, 40, 150)
)
cafes$revenue <- cafes$price * cafes$cups
cafes[order(-cafes$revenue), ]`
            },
            {
              type: 'choice',
              q: 'What does <code>order(c(30, 10, 20))</code> show?',
              mono: true,
              options: ['[1] 2 3 1', '[1] 10 20 30', '[1] 3 1 2', '[1] 1 2 3'],
              answer: 0,
              why: 'order() returns positions: the smallest value is 2nd, then 3rd, then 1st.'
            },
            {
              type: 'fill',
              q: 'Sort the rows by cups, fewest first.',
              template: 'cafes[___(cafes$cups), ]',
              tokens: ['order', 'sort', 'rank', 'arrange'],
              answer: ['order'],
              why: 'order() gives row positions, which is what the brackets need. sort() returns the sorted values instead.'
            },
            {
              type: 'code',
              q: 'Add a column <code>revenue</code> (price × cups) and show only the name of the cafe with the highest revenue.',
              starter: `cafes <- data.frame(
  name = c("Abol", "Tona", "Jebena", "Kaffa"),
  city = c("Addis Ababa", "Hawassa", "Bahir Dar", "Jimma"),
  price = c(40, 35, 55, 30),
  cups = c(120, 90, 40, 150)
)
`,
              hint: 'cafes$revenue <- cafes$price * cafes$cups, then cafes$name[which.max(cafes$revenue)]',
              solution: `cafes <- data.frame(
  name = c("Abol", "Tona", "Jebena", "Kaffa"),
  city = c("Addis Ababa", "Hawassa", "Bahir Dar", "Jimma"),
  price = c(40, 35, 55, 30),
  cups = c(120, 90, 40, 150)
)
cafes$revenue <- cafes$price * cafes$cups
cafes$name[which.max(cafes$revenue)]`
            }
          ]
        },
        {
          id: 'r-group',
          title: 'Group summaries',
          steps: [
            {
              type: 'learn',
              title: 'Summaries by group',
              text: '<p><code>table()</code> counts how often each value appears. <code>tapply(values, groups, fn)</code> applies a function such as <code>sum</code> or <code>mean</code> to each group.</p>',
              code: `orders <- data.frame(
  drink = c("buna", "shai", "buna", "spris", "buna"),
  cups = c(3, 5, 6, 2, 4)
)
table(orders$drink)
tapply(orders$cups, orders$drink, sum)`
            },
            {
              type: 'choice',
              q: 'What does <code>table(c("a", "b", "a"))</code> count?',
              options: [
                'How many times each value appears',
                'The number of columns',
                'The sum of the values',
                'Unique values only'
              ],
              answer: 0,
              why: 'You get a count per value: a 2, b 1.'
            },
            {
              type: 'code',
              q: 'Show the average number of cups for each drink.',
              starter: `orders <- data.frame(
  drink = c("buna", "shai", "buna", "spris", "buna"),
  cups = c(3, 5, 6, 2, 4)
)
`,
              hint: 'tapply(orders$cups, orders$drink, mean)',
              solution: `orders <- data.frame(
  drink = c("buna", "shai", "buna", "spris", "buna"),
  cups = c(3, 5, 6, 2, 4)
)
tapply(orders$cups, orders$drink, mean)`
            }
          ]
        }
      ]
    },
    {
      title: 'Guided project',
      lessons: [
        {
          id: 'r-project',
          title: 'Coffee harvest report',
          project: true,
          steps: [
            {
              type: 'learn',
              title: 'Analyze a coffee harvest',
              text: "<p>You have harvest numbers for six coffee farms in three zones: kilograms picked and the price per kilogram in birr. You'll build a report step by step, and your code carries over from each step to the next.</p><p>The farms and numbers are made up for practice.</p>"
            },
            {
              type: 'code',
              q: 'Step 1: Show how many farms there are, then the total kilograms harvested.',
              starter: `# Coffee harvest report (made-up practice numbers)
farms <- data.frame(
  farm = c("Birhan", "Gelila", "Kidus", "Mekdes", "Tsion", "Yared"),
  zone = c("Jimma", "Sidama", "Jimma", "Guji", "Sidama", "Guji"),
  kg = c(1200, 950, 1800, 700, 1300, 1100),
  price = c(310, 360, 300, 380, 350, 370)
)
`,
              hint: 'nrow(farms) on one line, sum(farms$kg) on the next',
              solution: `# Coffee harvest report (made-up practice numbers)
farms <- data.frame(
  farm = c("Birhan", "Gelila", "Kidus", "Mekdes", "Tsion", "Yared"),
  zone = c("Jimma", "Sidama", "Jimma", "Guji", "Sidama", "Guji"),
  kg = c(1200, 950, 1800, 700, 1300, 1100),
  price = c(310, 360, 300, 380, 350, 370)
)
nrow(farms)
sum(farms$kg)
`
            },
            {
              type: 'code',
              carry: true,
              q: 'Step 2: Add a column <code>revenue</code> (kg × price) and show the total revenue of all farms.',
              hint: 'farms$revenue <- farms$kg * farms$price, then sum(farms$revenue)',
              solution: `# Coffee harvest report (made-up practice numbers)
farms <- data.frame(
  farm = c("Birhan", "Gelila", "Kidus", "Mekdes", "Tsion", "Yared"),
  zone = c("Jimma", "Sidama", "Jimma", "Guji", "Sidama", "Guji"),
  kg = c(1200, 950, 1800, 700, 1300, 1100),
  price = c(310, 360, 300, 380, 350, 370)
)
nrow(farms)
sum(farms$kg)
farms$revenue <- farms$kg * farms$price
sum(farms$revenue)
`
            },
            {
              type: 'code',
              carry: true,
              q: 'Step 3: Store the total kg per zone in a variable called <code>by_zone</code> using <code>tapply</code>, and show it.',
              hint: 'by_zone <- tapply(farms$kg, farms$zone, sum), then by_zone',
              solution: `# Coffee harvest report (made-up practice numbers)
farms <- data.frame(
  farm = c("Birhan", "Gelila", "Kidus", "Mekdes", "Tsion", "Yared"),
  zone = c("Jimma", "Sidama", "Jimma", "Guji", "Sidama", "Guji"),
  kg = c(1200, 950, 1800, 700, 1300, 1100),
  price = c(310, 360, 300, 380, 350, 370)
)
nrow(farms)
sum(farms$kg)
farms$revenue <- farms$kg * farms$price
sum(farms$revenue)
by_zone <- tapply(farms$kg, farms$zone, sum)
by_zone
`
            },
            {
              type: 'code',
              carry: true,
              q: 'Step 4: Show the name of the farm with the highest revenue.',
              hint: 'farms$farm[which.max(farms$revenue)]',
              solution: `# Coffee harvest report (made-up practice numbers)
farms <- data.frame(
  farm = c("Birhan", "Gelila", "Kidus", "Mekdes", "Tsion", "Yared"),
  zone = c("Jimma", "Sidama", "Jimma", "Guji", "Sidama", "Guji"),
  kg = c(1200, 950, 1800, 700, 1300, 1100),
  price = c(310, 360, 300, 380, 350, 370)
)
nrow(farms)
sum(farms$kg)
farms$revenue <- farms$kg * farms$price
sum(farms$revenue)
by_zone <- tapply(farms$kg, farms$zone, sum)
by_zone
farms$farm[which.max(farms$revenue)]
`
            },
            {
              type: 'code',
              carry: true,
              q: 'Step 5: Print a summary line with <code>cat</code>: <code>Top zone by kg: Jimma</code>, using <code>by_zone</code>.',
              hint: 'cat("Top zone by kg:", names(which.max(by_zone)), "\\n")',
              solution: `# Coffee harvest report (made-up practice numbers)
farms <- data.frame(
  farm = c("Birhan", "Gelila", "Kidus", "Mekdes", "Tsion", "Yared"),
  zone = c("Jimma", "Sidama", "Jimma", "Guji", "Sidama", "Guji"),
  kg = c(1200, 950, 1800, 700, 1300, 1100),
  price = c(310, 360, 300, 380, 350, 370)
)
nrow(farms)
sum(farms$kg)
farms$revenue <- farms$kg * farms$price
sum(farms$revenue)
by_zone <- tapply(farms$kg, farms$zone, sum)
by_zone
farms$farm[which.max(farms$revenue)]
cat("Top zone by kg:", names(which.max(by_zone)), "\\n")
`
            }
          ]
        }
      ]
    }
  ]
});
