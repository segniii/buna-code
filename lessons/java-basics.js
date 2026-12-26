// Course: Java Basics (10 lessons, including the guided project).
// Step types and fields are explained in CONTRIBUTING.md. Check your changes with: npm run validate
window.TRACKS = window.TRACKS || [];
window.TRACKS.push({
  id: 'java',
  lang: 'java',
  name: { en: 'Java Basics', am: 'የJava መሰረታዊ ነገሮች' },
  blurb: {
    en: 'The language behind Android apps and big systems: types, loops, methods, arrays and classes. Java here is built with CheerpJ, and the first run downloads it.',
    am: 'የAndroid መተግበሪያዎች ቋንቋ፦ አይነቶች፣ ዙሮች፣ ሜተዶች፣ አሬዮች እና ክላሶች። እዚህ ያለው Java በCheerpJ የተገነባ ነው፤ የመጀመሪያው ሩጫ ያወርደዋል።'
  },
  units: [
    {
      title: 'First programs',
      lessons: [
        {
          id: 'java-hello',
          title: 'Hello, Java',
          steps: [
            {
              type: 'learn',
              title: 'Every Java program lives in a class',
              text: "<p>Java code goes inside a <em>class</em>. Here it's called <code>Main</code>, and the program starts at its <code>main</code> method. <code>System.out.println</code> prints a line, and every statement ends with a semicolon. The first run downloads Java into your browser, so it takes a moment.</p>",
              code: `public class Main {
    public static void main(String[] args) {
        System.out.println("Selam!");
        System.out.println(7 * 6);
    }
}
`
            },
            {
              type: 'choice',
              q: 'Where does a Java program start running?',
              mono: true,
              options: [
                'public static void main(String[] args)',
                'The first line of the file',
                'class Main',
                'System.out'
              ],
              answer: 0,
              why: "Java looks for the main method and runs what's inside it."
            },
            {
              type: 'fill',
              q: 'Print the word <code>Buna</code>.',
              template: 'System.out.___("Buna");',
              tokens: ['println', 'log', 'echo', 'write'],
              answer: ['println'],
              why: '<code>println</code> prints and then starts a new line.'
            },
            {
              type: 'code',
              q: 'Print <code>Selam, Addis Ababa!</code>',
              starter: `public class Main {
    public static void main(String[] args) {
        // your code here
    }
}
`,
              hint: 'System.out.println("Selam, Addis Ababa!");',
              solution: `public class Main {
    public static void main(String[] args) {
        System.out.println("Selam, Addis Ababa!");
    }
}
`,
              expect: 'Selam, Addis Ababa!'
            }
          ]
        },
        {
          id: 'java-vars',
          title: 'Variables and types',
          steps: [
            {
              type: 'learn',
              title: 'Java wants to know the type',
              text: '<p>In Java, every variable has a type: <code>int</code> for whole numbers, <code>double</code> for decimals, <code>String</code> for text and <code>boolean</code> for true or false.</p>',
              code: `public class Main {
    public static void main(String[] args) {
        String city = "Gondar";
        int cups = 3;
        double price = 45.5;
        boolean open = true;
        System.out.println(city + " " + cups + " " + price + " " + open);
    }
}
`
            },
            {
              type: 'choice',
              q: 'Which type holds <code>3.5</code>?',
              mono: true,
              options: ['double', 'int', 'String', 'boolean'],
              answer: 0,
              why: '<code>int</code> holds whole numbers only. Decimals need <code>double</code>.'
            },
            {
              type: 'order',
              q: 'Put the lines in order so the program prints <code>Total: 90</code>.',
              lines: [
                'int price = 45;',
                'int cups = 2;',
                'int total = price * cups;',
                'System.out.println("Total: " + total);'
              ],
              why: 'Each variable has to exist before you use it.'
            },
            {
              type: 'code',
              q: 'Create <code>int cups = 3</code> and <code>double price = 45.5</code>, then print the total cost.',
              starter: `public class Main {
    public static void main(String[] args) {
        // your code here
    }
}
`,
              hint: 'System.out.println(cups * price);',
              solution: `public class Main {
    public static void main(String[] args) {
        int cups = 3;
        double price = 45.5;
        System.out.println(cups * price);
    }
}
`,
              expect: '136.5'
            }
          ]
        }
      ]
    },
    {
      title: 'Decisions and loops',
      lessons: [
        {
          id: 'java-if',
          title: 'if and else',
          steps: [
            {
              type: 'learn',
              title: 'Choose what runs',
              text: '<p><code>if</code> runs a block when its condition is true, and <code>else</code> covers every other case. Compare with <code>&gt;</code>, <code>&lt;</code>, <code>==</code>, and combine with <code>&amp;&amp;</code> (and) or <code>||</code> (or).</p>',
              code: `public class Main {
    public static void main(String[] args) {
        int temp = 31;
        if (temp > 28) {
            System.out.println("Hot day in Dire Dawa");
        } else {
            System.out.println("Nice weather");
        }
    }
}
`
            },
            {
              type: 'choice',
              q: 'Which checks if two numbers are equal?',
              mono: true,
              options: ['==', '=', '===', 'equals'],
              answer: 0,
              why: 'One <code>=</code> stores a value. Two <code>==</code> compare numbers.'
            },
            {
              type: 'code',
              q: 'Print <code>pass</code> if <code>score</code> is 50 or more, otherwise <code>retry</code>.',
              starter: `public class Main {
    public static void main(String[] args) {
        int score = 64;
    }
}
`,
              hint: 'if (score >= 50) { ... } else { ... }',
              solution: `public class Main {
    public static void main(String[] args) {
        int score = 64;
        if (score >= 50) {
            System.out.println("pass");
        } else {
            System.out.println("retry");
        }
    }
}
`,
              expect: 'pass'
            }
          ]
        },
        {
          id: 'java-loops',
          title: 'Loops',
          steps: [
            {
              type: 'learn',
              title: 'Repeat with for and while',
              text: '<p>A <code>for</code> loop has a start, a condition and a step. <code>i++</code> adds 1. A <code>while</code> loop repeats as long as its condition is true.</p>',
              code: `public class Main {
    public static void main(String[] args) {
        for (int i = 1; i <= 3; i++) {
            System.out.println("Round " + i);
        }
        int saved = 0;
        while (saved < 1000) {
            saved += 300;
        }
        System.out.println(saved);
    }
}
`
            },
            {
              type: 'choice',
              q: 'How many times does <code>for (int i = 0; i &lt; 5; i++)</code> run?',
              mono: true,
              options: ['5', '4', '6', '0'],
              answer: 0,
              why: 'i goes 0, 1, 2, 3, 4.'
            },
            {
              type: 'code',
              q: 'Print the multiples of 5 from 5 to 25, one per line.',
              starter: `public class Main {
    public static void main(String[] args) {
        // your code here
    }
}
`,
              hint: 'for (int i = 1; i <= 5; i++) { System.out.println(i * 5); }',
              solution: `public class Main {
    public static void main(String[] args) {
        for (int i = 1; i <= 5; i++) {
            System.out.println(i * 5);
        }
    }
}
`,
              expect: `5
10
15
20
25`
            }
          ]
        }
      ]
    },
    {
      title: 'Methods and arrays',
      lessons: [
        {
          id: 'java-methods',
          title: 'Methods',
          steps: [
            {
              type: 'learn',
              title: 'Reusable blocks of code',
              text: "<p>A method is Java's word for a function. <code>static int area(int w, int h)</code> takes two whole numbers and returns one. Methods go inside the class, next to <code>main</code>.</p>",
              code: `public class Main {
    static int area(int w, int h) {
        return w * h;
    }

    public static void main(String[] args) {
        System.out.println(area(4, 5));
    }
}
`
            },
            {
              type: 'choice',
              q: 'In <code>static int area(int w, int h)</code>, what does the first <code>int</code> mean?',
              options: [
                'The method returns a whole number',
                'w must be positive',
                'The method has one input',
                'It runs once'
              ],
              answer: 0,
              why: 'The type before the name is what the method gives back.'
            },
            {
              type: 'code',
              q: 'Write <code>static int teffCost(int kg)</code> that returns <code>kg * 120</code>, then print <code>teffCost(25)</code>. (The price is made up.)',
              starter: `public class Main {
    // write teffCost here

    public static void main(String[] args) {
        // print teffCost(25)
    }
}
`,
              hint: 'static int teffCost(int kg) { return kg * 120; }',
              solution: `public class Main {
    static int teffCost(int kg) {
        return kg * 120;
    }

    public static void main(String[] args) {
        System.out.println(teffCost(25));
    }
}
`,
              expect: '3000'
            }
          ]
        },
        {
          id: 'java-arrays',
          title: 'Arrays',
          steps: [
            {
              type: 'learn',
              title: 'Many values in one variable',
              text: '<p>An array holds a fixed number of values of one type. Positions start at 0, <code>.length</code> says how many there are, and a for-each loop visits each one.</p>',
              code: `public class Main {
    public static void main(String[] args) {
        String[] cities = {"Addis Ababa", "Nairobi", "Kigali"};
        System.out.println(cities[0]);
        System.out.println(cities.length);
        for (String c : cities) {
            System.out.println(c);
        }
    }
}
`
            },
            {
              type: 'choice',
              q: 'With <code>int[] n = {4, 8, 15}</code>, what is <code>n[1]</code>?',
              mono: true,
              options: ['8', '4', '15', 'An error'],
              answer: 0,
              why: 'Position 1 is the second item.'
            },
            {
              type: 'code',
              q: 'Add up the rainfall readings and print the total. (The numbers are made up.)',
              starter: `public class Main {
    public static void main(String[] args) {
        int[] rain = {120, 85, 210, 40};
    }
}
`,
              hint: 'int total = 0; for (int r : rain) { total += r; }',
              solution: `public class Main {
    public static void main(String[] args) {
        int[] rain = {120, 85, 210, 40};
        int total = 0;
        for (int r : rain) {
            total += r;
        }
        System.out.println(total);
    }
}
`,
              expect: '455'
            }
          ]
        }
      ]
    },
    {
      title: 'Strings and objects',
      lessons: [
        {
          id: 'java-strings',
          title: 'Working with Strings',
          steps: [
            {
              type: 'learn',
              title: 'Text has handy methods',
              text: '<p>Strings have methods such as <code>length()</code>, <code>toUpperCase()</code> and <code>contains()</code>. To compare two Strings, use <code>.equals()</code>, not <code>==</code>.</p>',
              code: `public class Main {
    public static void main(String[] args) {
        String city = "Mekelle";
        System.out.println(city.length());
        System.out.println(city.toUpperCase());
        System.out.println(city.equals("Mekelle"));
    }
}
`
            },
            {
              type: 'choice',
              q: 'How should you check if two Strings have the same text?',
              mono: true,
              options: ['a.equals(b)', 'a == b', 'a = b', 'a.same(b)'],
              answer: 0,
              why: '<code>==</code> checks whether they are the same object in memory, not whether the text matches.'
            },
            {
              type: 'code',
              q: 'Print the name in capital letters, then how many letters it has.',
              starter: `public class Main {
    public static void main(String[] args) {
        String name = "Lalibela";
    }
}
`,
              hint: 'name.toUpperCase() and name.length()',
              solution: `public class Main {
    public static void main(String[] args) {
        String name = "Lalibela";
        System.out.println(name.toUpperCase());
        System.out.println(name.length());
    }
}
`,
              expect: `LALIBELA
8`
            }
          ]
        },
        {
          id: 'java-classes',
          title: 'Classes and objects',
          steps: [
            {
              type: 'learn',
              title: 'Make your own types',
              text: '<p>A class is a blueprint, and <code>new</code> makes an object from it. A <em>constructor</em> sets up each new object. Here, <code>Cafe</code> sits in the same file as <code>Main</code>.</p>',
              code: `class Cafe {
    String name;
    int seats;

    Cafe(String name, int seats) {
        this.name = name;
        this.seats = seats;
    }

    String describe() {
        return name + " has " + seats + " seats";
    }
}

public class Main {
    public static void main(String[] args) {
        Cafe c = new Cafe("Tona Corner", 25);
        System.out.println(c.describe());
    }
}
`
            },
            {
              type: 'choice',
              q: 'What does <code>new Cafe("Abol", 40)</code> do?',
              options: ['Makes a new Cafe object', 'Prints the cafe', 'Deletes a cafe', 'Copies the class'],
              answer: 0,
              why: '<code>new</code> runs the constructor and gives back a fresh object.'
            },
            {
              type: 'code',
              q: 'Make a Cafe called <code>Kaffa Roots</code> with <code>30</code> seats, and print its description.',
              starter: `class Cafe {
    String name;
    int seats;

    Cafe(String name, int seats) {
        this.name = name;
        this.seats = seats;
    }

    String describe() {
        return name + " has " + seats + " seats";
    }
}

public class Main {
    public static void main(String[] args) {
        // your code here
    }
}
`,
              hint: 'Cafe c = new Cafe("Kaffa Roots", 30); System.out.println(c.describe());',
              solution: `class Cafe {
    String name;
    int seats;

    Cafe(String name, int seats) {
        this.name = name;
        this.seats = seats;
    }

    String describe() {
        return name + " has " + seats + " seats";
    }
}

public class Main {
    public static void main(String[] args) {
        Cafe c = new Cafe("Kaffa Roots", 30);
        System.out.println(c.describe());
    }
}
`,
              expect: 'Kaffa Roots has 30 seats'
            }
          ]
        },
        {
          id: 'java-lists',
          title: 'ArrayList',
          steps: [
            {
              type: 'learn',
              title: 'Lists that can grow',
              text: '<p>Arrays have a fixed size. An <code>ArrayList</code> can grow: <code>add()</code> puts in an item, <code>get()</code> reads one and <code>size()</code> counts them. Import it at the top of the file.</p>',
              code: `import java.util.ArrayList;

public class Main {
    public static void main(String[] args) {
        ArrayList<String> stops = new ArrayList<>();
        stops.add("Mexico Square");
        stops.add("Piassa");
        System.out.println(stops.size());
        System.out.println(stops.get(1));
    }
}
`
            },
            {
              type: 'choice',
              q: 'Which method adds an item to an ArrayList?',
              mono: true,
              options: ['add()', 'push()', 'append()', 'insert()'],
              answer: 0,
              why: "Java's lists use <code>add()</code>."
            },
            {
              type: 'code',
              q: 'Add <code>Accra</code>, <code>Dakar</code> and <code>Lagos</code> to the list, then print how many cities it has.',
              starter: `import java.util.ArrayList;

public class Main {
    public static void main(String[] args) {
        ArrayList<String> cities = new ArrayList<>();
        // your code here
    }
}
`,
              hint: 'cities.add("Accra"); ... then System.out.println(cities.size());',
              solution: `import java.util.ArrayList;

public class Main {
    public static void main(String[] args) {
        ArrayList<String> cities = new ArrayList<>();
        cities.add("Accra");
        cities.add("Dakar");
        cities.add("Lagos");
        System.out.println(cities.size());
    }
}
`,
              expect: '3'
            }
          ]
        }
      ]
    },
    {
      title: 'Guided project',
      lessons: [
        {
          id: 'java-project',
          title: 'Bajaj fare calculator',
          project: true,
          steps: [
            {
              type: 'learn',
              title: 'Build a fare calculator',
              text: "<p>A bajaj driver charges a base fare plus a price per kilometre. You'll build a program that works out fares, prints a day's trips, adds up the total and finds the longest trip. Your code carries over from each step to the next. The prices are made up.</p>"
            },
            {
              type: 'code',
              q: 'Step 1: Make <code>int baseFare = 20</code> and <code>int perKm = 8</code>, then print the fare for a 4 km trip.',
              starter: `public class Main {
    public static void main(String[] args) {
        // Bajaj fares
    }
}
`,
              hint: 'System.out.println(baseFare + 4 * perKm);',
              solution: `public class Main {
    public static void main(String[] args) {
        int baseFare = 20;
        int perKm = 8;
        System.out.println(baseFare + 4 * perKm);
    }
}
`,
              expect: '52'
            },
            {
              type: 'code',
              carry: true,
              q: 'Step 2: Add a method <code>static int fare(int km)</code> above <code>main</code> that returns <code>20 + km * 8</code>. Print <code>fare(10)</code> after your first line.',
              hint: 'static int fare(int km) { return 20 + km * 8; } goes inside the class, outside main.',
              solution: `public class Main {
    static int fare(int km) {
        return 20 + km * 8;
    }

    public static void main(String[] args) {
        int baseFare = 20;
        int perKm = 8;
        System.out.println(baseFare + 4 * perKm);
        System.out.println(fare(10));
    }
}
`,
              expect: `52
100`
            },
            {
              type: 'code',
              carry: true,
              q: 'Step 3: Make an array <code>int[] trips = {3, 7, 12}</code> and print each trip like <code>3 km: 44 birr</code>.',
              hint: 'for (int km : trips) { System.out.println(km + " km: " + fare(km) + " birr"); }',
              solution: `public class Main {
    static int fare(int km) {
        return 20 + km * 8;
    }

    public static void main(String[] args) {
        int baseFare = 20;
        int perKm = 8;
        System.out.println(baseFare + 4 * perKm);
        System.out.println(fare(10));
        int[] trips = {3, 7, 12};
        for (int km : trips) {
            System.out.println(km + " km: " + fare(km) + " birr");
        }
    }
}
`,
              expect: `52
100
3 km: 44 birr
7 km: 76 birr
12 km: 116 birr`
            },
            {
              type: 'code',
              carry: true,
              q: 'Step 4: Add up the fares of all the trips and print <code>Total: 236 birr</code>.',
              hint: 'int total = 0; then add fare(km) for each trip.',
              solution: `public class Main {
    static int fare(int km) {
        return 20 + km * 8;
    }

    public static void main(String[] args) {
        int baseFare = 20;
        int perKm = 8;
        System.out.println(baseFare + 4 * perKm);
        System.out.println(fare(10));
        int[] trips = {3, 7, 12};
        for (int km : trips) {
            System.out.println(km + " km: " + fare(km) + " birr");
        }
        int total = 0;
        for (int km : trips) {
            total += fare(km);
        }
        System.out.println("Total: " + total + " birr");
    }
}
`,
              expect: `52
100
3 km: 44 birr
7 km: 76 birr
12 km: 116 birr
Total: 236 birr`
            },
            {
              type: 'code',
              carry: true,
              q: 'Step 5: Find the longest trip and print <code>Longest trip: 12 km</code>.',
              hint: 'Start with longest = trips[0] and update it whenever a trip is longer.',
              solution: `public class Main {
    static int fare(int km) {
        return 20 + km * 8;
    }

    public static void main(String[] args) {
        int baseFare = 20;
        int perKm = 8;
        System.out.println(baseFare + 4 * perKm);
        System.out.println(fare(10));
        int[] trips = {3, 7, 12};
        for (int km : trips) {
            System.out.println(km + " km: " + fare(km) + " birr");
        }
        int total = 0;
        for (int km : trips) {
            total += fare(km);
        }
        System.out.println("Total: " + total + " birr");
        int longest = trips[0];
        for (int km : trips) {
            if (km > longest) {
                longest = km;
            }
        }
        System.out.println("Longest trip: " + longest + " km");
    }
}
`,
              expect: `52
100
3 km: 44 birr
7 km: 76 birr
12 km: 116 birr
Total: 236 birr
Longest trip: 12 km`
            }
          ]
        }
      ]
    }
  ]
});
