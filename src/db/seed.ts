import { config } from "dotenv";

// Load .env.local first (for local dev), fallback to .env
config({ path: [".env.local", ".env"], override: true });
import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import { questions, content, options } from "./schema";

const connectionString = process.env.DATABASE_URL!;
const client = postgres(connectionString, { max: 1 });
const db = drizzle(client);

// 20 high-quality JS syntax questions
const seedQuestions = [
  // Ternary Operators (5 questions)
  {
    slug: "ternary-basic-1",
    category: "Ternary",
    difficulty: 1,
    text: "What does this code output?",
    codeBlock: `const age = 18;
const status = age >= 18 ? 'adult' : 'minor';
console.log(status);`,
    options: [
      { label: "'adult'", isCorrect: true },
      { label: "'minor'", isCorrect: false },
      { label: "undefined", isCorrect: false },
      { label: "18", isCorrect: false },
    ],
  },
  {
    slug: "ternary-nested-1",
    category: "Ternary",
    difficulty: 2,
    text: "What does this nested ternary evaluate to?",
    codeBlock: `const score = 85;
const grade = score >= 90 ? 'A' : score >= 80 ? 'B' : 'C';`,
    options: [
      { label: "'B'", isCorrect: true },
      { label: "'A'", isCorrect: false },
      { label: "'C'", isCorrect: false },
      { label: "Error", isCorrect: false },
    ],
  },
  {
    slug: "ternary-falsy-1",
    category: "Ternary",
    difficulty: 2,
    text: "What is the value of result?",
    codeBlock: `const value = 0;
const result = value ? 'truthy' : 'falsy';`,
    options: [
      { label: "'falsy'", isCorrect: true },
      { label: "'truthy'", isCorrect: false },
      { label: "0", isCorrect: false },
      { label: "undefined", isCorrect: false },
    ],
  },
  {
    slug: "ternary-null-1",
    category: "Ternary",
    difficulty: 1,
    text: "What does this expression return?",
    codeBlock: `const user = null;
const name = user ? user.name : 'Guest';`,
    options: [
      { label: "'Guest'", isCorrect: true },
      { label: "null", isCorrect: false },
      { label: "undefined", isCorrect: false },
      { label: "Error", isCorrect: false },
    ],
  },
  {
    slug: "ternary-assignment-1",
    category: "Ternary",
    difficulty: 2,
    text: "What is logged to the console?",
    codeBlock: `let x = 5;
x = x > 3 ? x * 2 : x + 2;
console.log(x);`,
    options: [
      { label: "10", isCorrect: true },
      { label: "7", isCorrect: false },
      { label: "5", isCorrect: false },
      { label: "12", isCorrect: false },
    ],
  },

  // Arrow Functions (5 questions)
  {
    slug: "arrow-implicit-return-1",
    category: "Arrow Functions",
    difficulty: 1,
    text: "What does this arrow function return?",
    codeBlock: `const double = x => x * 2;
console.log(double(5));`,
    options: [
      { label: "10", isCorrect: true },
      { label: "undefined", isCorrect: false },
      { label: "'x * 2'", isCorrect: false },
      { label: "Error", isCorrect: false },
    ],
  },
  {
    slug: "arrow-object-return-1",
    category: "Arrow Functions",
    difficulty: 2,
    text: "What is the result?",
    codeBlock: `const getUser = () => ({ name: 'John' });
console.log(getUser().name);`,
    options: [
      { label: "'John'", isCorrect: true },
      { label: "undefined", isCorrect: false },
      { label: "Error", isCorrect: false },
      { label: "{ name: 'John' }", isCorrect: false },
    ],
  },
  {
    slug: "arrow-this-1",
    category: "Arrow Functions",
    difficulty: 3,
    text: "What does this log?",
    codeBlock: `const obj = {
  name: 'Alice',
  greet: () => console.log(this.name)
};
obj.greet();`,
    options: [
      { label: "undefined", isCorrect: true },
      { label: "'Alice'", isCorrect: false },
      { label: "Error", isCorrect: false },
      { label: "null", isCorrect: false },
    ],
  },
  {
    slug: "arrow-array-method-1",
    category: "Arrow Functions",
    difficulty: 1,
    text: "What is the resulting array?",
    codeBlock: `const nums = [1, 2, 3];
const doubled = nums.map(n => n * 2);`,
    options: [
      { label: "[2, 4, 6]", isCorrect: true },
      { label: "[1, 2, 3]", isCorrect: false },
      { label: "6", isCorrect: false },
      { label: "[1, 4, 9]", isCorrect: false },
    ],
  },
  {
    slug: "arrow-filter-1",
    category: "Arrow Functions",
    difficulty: 2,
    text: "What does the filter return?",
    codeBlock: `const nums = [1, 2, 3, 4, 5];
const even = nums.filter(n => n % 2 === 0);`,
    options: [
      { label: "[2, 4]", isCorrect: true },
      { label: "[1, 3, 5]", isCorrect: false },
      { label: "[false, true, false, true, false]", isCorrect: false },
      { label: "2", isCorrect: false },
    ],
  },

  // Async/Await (5 questions)
  {
    slug: "async-basic-1",
    category: "Async/Await",
    difficulty: 1,
    text: "What does an async function always return?",
    codeBlock: `async function getData() {
  return 'hello';
}`,
    options: [
      { label: "A Promise", isCorrect: true },
      { label: "A string", isCorrect: false },
      { label: "undefined", isCorrect: false },
      { label: "An async iterator", isCorrect: false },
    ],
  },
  {
    slug: "async-await-order-1",
    category: "Async/Await",
    difficulty: 2,
    text: "What order are the logs printed?",
    codeBlock: `async function test() {
  console.log('A');
  await Promise.resolve();
  console.log('B');
}
test();
console.log('C');`,
    options: [
      { label: "A, C, B", isCorrect: true },
      { label: "A, B, C", isCorrect: false },
      { label: "C, A, B", isCorrect: false },
      { label: "A, C, then B after a delay", isCorrect: false },
    ],
  },
  {
    slug: "async-error-1",
    category: "Async/Await",
    difficulty: 2,
    text: "How do you catch errors with async/await?",
    codeBlock: `async function fetchData() {
  throw new Error('Failed');
}`,
    options: [
      { label: "try/catch block", isCorrect: true },
      { label: ".error() method", isCorrect: false },
      { label: "onError callback", isCorrect: false },
      { label: "async functions don't throw errors", isCorrect: false },
    ],
  },
  {
    slug: "async-parallel-1",
    category: "Async/Await",
    difficulty: 3,
    text: "How do you run promises in parallel?",
    codeBlock: `const p1 = fetch('/api/1');
const p2 = fetch('/api/2');`,
    options: [
      { label: "await Promise.all([p1, p2])", isCorrect: true },
      { label: "await p1; await p2;", isCorrect: false },
      { label: "async.parallel([p1, p2])", isCorrect: false },
      { label: "Promise.parallel([p1, p2])", isCorrect: false },
    ],
  },
  {
    slug: "async-return-1",
    category: "Async/Await",
    difficulty: 2,
    text: "What is logged?",
    codeBlock: `async function getValue() {
  return await 42;
}
getValue().then(console.log);`,
    options: [
      { label: "42", isCorrect: true },
      { label: "Promise { 42 }", isCorrect: false },
      { label: "undefined", isCorrect: false },
      { label: "Error", isCorrect: false },
    ],
  },

  // Optional Chaining & Nullish Coalescing (5 questions)
  {
    slug: "optional-chain-basic-1",
    category: "Optional Chaining",
    difficulty: 1,
    text: "What does this return?",
    codeBlock: `const user = { profile: { name: 'John' } };
console.log(user?.profile?.name);`,
    options: [
      { label: "'John'", isCorrect: true },
      { label: "undefined", isCorrect: false },
      { label: "null", isCorrect: false },
      { label: "Error", isCorrect: false },
    ],
  },
  {
    slug: "optional-chain-null-1",
    category: "Optional Chaining",
    difficulty: 1,
    text: "What does this return?",
    codeBlock: `const user = null;
console.log(user?.profile?.name);`,
    options: [
      { label: "undefined", isCorrect: true },
      { label: "null", isCorrect: false },
      { label: "Error", isCorrect: false },
      { label: "''", isCorrect: false },
    ],
  },
  {
    slug: "nullish-coalesce-1",
    category: "Optional Chaining",
    difficulty: 2,
    text: "What does ?? return?",
    codeBlock: `const value = 0;
console.log(value ?? 'default');`,
    options: [
      { label: "0", isCorrect: true },
      { label: "'default'", isCorrect: false },
      { label: "null", isCorrect: false },
      { label: "undefined", isCorrect: false },
    ],
  },
  {
    slug: "nullish-vs-or-1",
    category: "Optional Chaining",
    difficulty: 2,
    text: "What's the difference between || and ???",
    codeBlock: `const a = '' || 'fallback';
const b = '' ?? 'fallback';`,
    options: [
      { label: "a='fallback', b=''", isCorrect: true },
      { label: "a='', b='fallback'", isCorrect: false },
      { label: "Both equal 'fallback'", isCorrect: false },
      { label: "Both equal ''", isCorrect: false },
    ],
  },
  {
    slug: "optional-chain-method-1",
    category: "Optional Chaining",
    difficulty: 2,
    text: "What happens here?",
    codeBlock: `const obj = { greet: null };
console.log(obj.greet?.());`,
    options: [
      { label: "undefined", isCorrect: true },
      { label: "null", isCorrect: false },
      { label: "Error: greet is not a function", isCorrect: false },
      { label: "Error: Cannot read property", isCorrect: false },
    ],
  },
];

async function seed() {
  console.log("🌱 Starting seed...");

  try {
    // Clear existing data
    console.log("Clearing existing data...");
    await db.delete(options);
    await db.delete(content);
    await db.delete(questions);

    // Insert questions
    for (const q of seedQuestions) {
      console.log(`Inserting question: ${q.slug}`);

      // Insert question
      const [insertedQuestion] = await db
        .insert(questions)
        .values({
          slug: q.slug,
          category: q.category,
          difficulty: q.difficulty,
        })
        .returning();

      // Insert content
      await db.insert(content).values({
        questionId: insertedQuestion.id,
        text: q.text,
        codeBlock: q.codeBlock,
      });

      // Insert options
      await db.insert(options).values(
        q.options.map((opt) => ({
          questionId: insertedQuestion.id,
          label: opt.label,
          isCorrect: opt.isCorrect,
        }))
      );
    }

    console.log(`✅ Successfully seeded ${seedQuestions.length} questions!`);
  } catch (error) {
    console.error("❌ Seed failed:", error);
    throw error;
  } finally {
    await client.end();
  }
}

seed()
  .then(() => {
    console.log("Seed completed!");
    process.exit(0);
  })
  .catch((error) => {
    console.error("Seed error:", error);
    process.exit(1);
  });
