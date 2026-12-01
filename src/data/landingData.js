export const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Curriculum", href: "#curriculum" },
  { label: "Learning Activities", href: "#activities" },
  { label: "For Parents", href: "#why-choose-us" },
  { label: "Testing", href: "#why-choose-us" },
];

export const PHASES = [
  { id: 1, title: "Phase 01", range: "Week 1–7", weeks: [1, 2, 3, 4, 5, 6, 7] },
  {
    id: 2,
    title: "Phase 02",
    range: "Week 8–14",
    weeks: [8, 9, 10, 11, 12, 13, 14],
  },
  {
    id: 3,
    title: "Phase 03",
    range: "Week 15–21",
    weeks: [15, 16, 17, 18, 19, 20, 21],
  },
  {
    id: 4,
    title: "Phase 04",
    range: "Week 22–28",
    weeks: [22, 23, 24, 25, 26, 27, 28],
  },
];

const WEEK_TOPICS_BY_PHASE = {
  1: [
    [
      "Different",
      "Same",
      "Same and different",
      "Classify shapes by color",
      "Classify and sort by color",
    ],
    [
      "Identify numbers – up to 3",
      "Learn to count – up to 3",
      "Choose the number that you hear – up to 3",
      "Count pictures – up to 3",
      "Count out stickers – up to 3",
      "Represent numbers with pictures – up to 3",
    ],
    [
      "Count dots – up to 3",
      "Count shapes – up to 3",
      "Count on frames – up to 3",
      "Show numbers on frames – up to 3",
      "Represent numbers with shapes – up to 3",
    ],
    [
      "Count pictures – up to 5",
      "Count out stickers – up to 5",
      "Classify and sort by shape",
      "Rectangles",
      "Name the shape",
      "Sort flat shapes",
    ],
    [
      "Identify numbers – up to 5",
      "Learn to count – up to 5",
      "Choose the number that you hear – up to 5",
      "Circles",
      "Triangles",
      "Squares",
    ],
    [
      "Count dots – up to 5",
      "Count shapes in rows – up to 5",
      "Count cubes – up to 5",
      "Count on frames – up to 5",
      "Show numbers with cubes – up to 5",
      "Show numbers on frames – up to 5",
    ],
    [
      "Count scattered shapes – up to 5",
      "Represent numbers with pictures – up to 5",
      "Represent numbers with shapes – up to 5",
      "Put numbers up to 5 in counting order",
      "What number comes next? – up to 5",
    ],
  ],
  2: [
    [
      "One more with pictures – up to 5",
      "One less with pictures – up to 5",
      "Inside and outside",
      "Left and right",
      "Top and bottom",
      "Beside and next to",
    ],
    [
      "Choose the number that you hear – up to 7",
      "Learn to count – up to 7",
      "Count pictures – up to 7",
      "Left, middle, and right",
      "Top, middle, and bottom",
      "Above and below",
    ],
    [
      "Count cubes – up to 7",
      "Show numbers with cubes – up to 7",
      "Show numbers on ten frames – up to 7",
      "Count on ten frames – up to 7",
      "Count out stickers – up to 7",
      "Represent numbers – up to 7",
    ],
    [
      "Choose the number that you hear – up to 9",
      "Learn to count – up to 9",
      "Count pictures – up to 9",
      "Count cubes – up to 9",
      "Show numbers with cubes – up to 9",
    ],
    [
      "Count on ten frames – up to 9",
      "Count out stickers – up to 9",
      "Show numbers on ten frames – up to 9",
      "Represent numbers – up to 9",
      "Identify numbers – up to 10",
      "Learn to count – up to 10",
    ],
    [
      "Choose the number that you hear – up to 10",
      "Count pictures – up to 10",
      "Count dots – up to 10",
      "Count shapes in rows – up to 10",
      "Count scattered shapes – up to 10",
      "Count out stickers – up to 10",
    ],
    [
      "Count shapes in rings – up to 10",
      "What number comes next? – up to 10",
      "Color patterns",
      "Size patterns",
      "Shape patterns",
      "What comes next?",
    ],
  ],
  3: [
    [
      "Count cubes – up to 10",
      "Count on ten frames – up to 10",
      "Show numbers with cubes – up to 10",
      "Show numbers on ten frames – up to 10",
      "Represent numbers – up to 10",
    ],
    [
      "One more with pictures – up to 10",
      "One less with pictures – up to 10",
      "Long and short",
      "Tall and short",
      "Wide and narrow",
      "Light and heavy",
    ],
    [
      "Circles, squares, triangles, and rectangles",
      "Count sides",
      "Count corners",
      "Count sides and corners",
      "Holds more or less",
      "Compare size, weight, and capacity",
    ],
    [
      "More",
      "Fewer",
      "Fewer and more – compare by matching",
      "Fewer and more – compare by counting",
      "Fewer and more – compare in a mixed group",
      "Fewer, more, and same",
    ],
    [
      "Are there enough?",
      "Are there the same number?",
      "Which number is larger?",
      "Which number is largest?",
      "Which number is smaller?",
      "Which number is smallest?",
    ],
    [
      "Flat and solid shapes",
      "Spheres",
      "Small Coins (1 and 2 Rupees)",
      "Big Coins (5 and 10 Rupees)",
      "All Coins (1, 2, 5 & 10 Rupees)",
      "Count Coins",
    ],
    [
      "Cubes",
      "Cones",
      "Cylinders",
      "Select solid shapes",
      "Name the solid shape",
      "Identify shapes traced from solids",
    ],
  ],
  4: [
    [
      "Identify numbers – up to 20",
      "Count pictures – up to 20",
      "Count on ten frames – up to 20",
      "Solid shapes in the real world I",
      "Solid shapes in the real world II",
    ],
    [
      "Count shapes – up to 20",
      "Show numbers on ten frames – up to 20",
      "Represent numbers – up to 20",
      "Count up – up to 20",
    ],
    [
      "Put together numbers using cubes – sums up to 5",
      "Build cube trains to add up to 5 – words",
      "Add with cubes – sums up to 5",
      "Build cube trains to add up to 5 – addition sentences",
    ],
    [
      "Add with pictures – sums up to 5",
      "Addition sentences up to 5 – which model matches?",
      "Addition sentences up to 5 – what does the model show?",
      "Addition word problems with pictures – sums up to 5",
    ],
    [
      "Take away cubes – numbers up to 5",
      "Subtract with cubes – numbers up to 5",
      "Subtract with pictures – numbers up to 5",
      "Subtraction word problems with pictures – numbers up to 5",
    ],
    [
      "Put together numbers using cubes – sums up to 10",
      "Build cube trains to add up to 10 – words",
      "Build cube trains to add up to 10 – addition sentences",
      "Add with pictures – sums up to 10",
      "Addition word problems with pictures – sums up to 10",
    ],
    [
      "Subtract with cubes – numbers up to 10",
      "Subtract with pictures – numbers up to 10",
      "Subtraction word problems with pictures – numbers up to 10",
    ],
  ],
};

export function getWeekDetails(weekNumber) {
  const phase = Math.ceil(weekNumber / 7);
  const index = (weekNumber - 1) % 7;
  const phaseRanges = {
    1: "WEEK 1-7",
    2: "WEEK 8-14",
    3: "WEEK 15-21",
    4: "WEEK 22-28",
  };
  return {
    weekNumber,
    label: `Week ${String(weekNumber).padStart(2, "0")}`,
    phaseLabel: `PHASE ${phase} • ${phaseRanges[phase]}`,
    topics: WEEK_TOPICS_BY_PHASE[phase][index],
  };
}

export const CONCEPTS = [
  { id: "01", title: "Numbers & Number Recognition", iconKey: "numbers" },
  { id: "02", title: "Counting to 20", iconKey: "counting" },
  { id: "03", title: "Basic Addition", iconKey: "addition" },
  { id: "04", title: "Basic Subtraction", iconKey: "subtraction" },
  { id: "05", title: "Colors", iconKey: "colors" },
  { id: "06", title: "Sorting", iconKey: "sorting" },
  { id: "07", title: "Position & Direction", iconKey: "position" },
  { id: "08", title: "Shapes", iconKey: "shapes" },
  { id: "09", title: "More Foundations", iconKey: "measurement" },
];

export const ACTIVITY_FEATURES = [
  { num: "01", text: "Interactive lessons" },
  { num: "02", text: "Picture-based questions" },
  { num: "03", text: "Fast-counting activities" },
  { num: "04", text: "Multiple-choice questions" },
  { num: "05", text: "Child-friendly voice guidance" },
  { num: "06", text: "Encouraging instant feedback" },
];

export const APP_ACTIVITY_CARDS = [
  { title: "Counting 1–5", subtitle: "5 Lessons", bg: "#e3f5f8", emoji: "🖐️" },
  { title: "Counting 6–10", subtitle: "6 Lessons", bg: "#f3e8ff", emoji: "🐛" },
  {
    title: "Comparing Numbers",
    subtitle: "4 Lessons",
    bg: "#fff3e0",
    emoji: "⚖️",
  },
  {
    title: "Counting 11–20",
    subtitle: "6 Lessons",
    bg: "#fce7f3",
    emoji: "🚂",
  },
  { title: "Measurement", subtitle: "5 Lessons", bg: "#e0f2fe", emoji: "📏" },
];

export const WHY_CHOOSE_ITEMS = [
  "A structured 28-week program",
  "Foundational number skills",
  "Early arithmetic & logic operations",
  "Shapes, colors, patterns & positions",
  "Interactive & visual learning",
  "An independent learning experience",
];
