export interface Pattern {
  id: string;
  title: string;
  blurb: string;
  code: string;
  note: string;
}

export const patterns: readonly Pattern[] = [
  {
    id: 'pure-functions',
    title: 'Pure Functions & Avoiding Side Effects',
    blurb:
      'A pure function always returns the same output for the same input and has no side effects — it never mutates external state, logs to console, or makes network calls.',
    code: `// ❌ Impure — relies on external state
let count = 0;
const incrementImpure = () => {
  count = count + 1;
  return count;
};

// ✅ Pure — all data flows through arguments & return
const increment = (n: number): number => n + 1;

// ✅ Pure — deterministic, no side effects
const greet = (name: string): string => \`Hello, \${name}!\`;
const result = greet("Pi"); // Always "Hello, Pi!"`,
    note: 'Use pure functions as your default. Push side effects (I/O, DB, network) to the edges of your application.',
  },
  {
    id: 'immutability',
    title: 'Immutability',
    blurb:
      'Never mutate existing values. Instead, return new objects, arrays, or primitives. This eliminates an entire class of bugs caused by shared mutable state.',
    code: `// ❌ Mutation — changes the original array
const addItemMutate = (items: string[], item: string): void => {
  items.push(item); // side effect!
};

// ✅ Immutable — returns a new array
const addItem = (items: readonly string[], item: string): readonly string[] =>
  [...items, item];

// ✅ Updating nested objects with spread
const updateUser = (
  user: { readonly name: string; readonly age: number },
  age: number
): { readonly name: string; readonly age: number } => ({
  ...user,
  age,
});`,
    note: 'Use spread operators, `concat`, `filter`, and `map` to create new values. Libraries like Immer or Immutable.js help at scale.',
  },
  {
    id: 'higher-order-functions',
    title: 'Higher-Order Functions',
    blurb:
      'A higher-order function either takes a function as an argument, returns a function, or both. It is the foundation of abstraction in functional programming.',
    code: `// A function that takes another function as an argument
const applyTwice = <T>(fn: (x: T) => T, value: T): T => fn(fn(value));

const double = (n: number): number => n * 2;
applyTwice(double, 5); // 20

// A function that returns a function
const createMultiplier = (factor: number): ((n: number) => number) =>
  (n: number): number => n * factor;

const triple = createMultiplier(3);
triple(7); // 21`,
    note: 'Use HOFs to abstract patterns like iteration, conditional execution, and resource management.',
  },
  {
    id: 'currying',
    title: 'Currying & Partial Application',
    blurb:
      'Currying transforms a function that takes multiple arguments into a sequence of functions each taking a single argument. Partial application fixes some arguments and returns a new function.',
    code: `// Curried — one arg at a time
const add = (a: number) => (b: number) => (c: number): number => a + b + c;

add(1)(2)(3); // 6

// Useful for incremental configuration
const greet = (greeting: string) => (name: string): string =>
  \`\${greeting}, \${name}!\`;

const sayHello = greet("Hello");
sayHello("Pi"); // "Hello, Pi!"

// Partial application via a helper
const partial = <Args extends unknown[], Fixed extends unknown[]>(
  fn: (...args: [...Fixed, ...Args]) => unknown,
  ...applied: Fixed
): ((...args: Args) => unknown) =>
  (...args: Args) => fn(...applied, ...args);`,
    note: 'Currying shines with function composition and when you want to create specialized functions from general ones.',
  },
  {
    id: 'composition',
    title: 'Function Composition',
    blurb:
      'Composition lets you combine simple functions to build complex logic. Data flows through a pipeline of transformations — left-to-right with `pipe`, right-to-left with `compose`.',
    code: `// Simple helpers
const trim = (s: string): string => s.trim();
const toLower = (s: string): string => s.toLowerCase();
const slugify = (s: string): string => s.replace(/\\s+/g, "-");

// pipe: left-to-right composition
const pipe =
  <T>(...fns: readonly ((x: T) => T)[]): ((x: T) => T) =>
  (x: T): T =>
    fns.reduce((acc, fn) => fn(acc), x);

// compose: right-to-left
const compose =
  <T>(...fns: readonly ((x: T) => T)[]): ((x: T) => T) =>
  (x: T): T =>
    fns.reduceRight((acc, fn) => fn(acc), x);

const normalize = pipe(trim, toLower, slugify);
normalize("  Hello World  "); // "hello-world"`,
    note: 'Build programs by composing small, single-purpose functions. `pipe` reads naturally, `compose` mirrors mathematical notation.',
  },
  {
    id: 'map-filter-reduce',
    title: 'Map / Filter / Reduce',
    blurb:
      'Replace imperative loops with declarative array transformations. `map` transforms, `filter` selects, `reduce` aggregates — no mutation, no index bookkeeping.',
    code: `interface Product {
  readonly name: string;
  readonly price: number;
  readonly inStock: boolean;
}

const products: readonly Product[] = [
  { name: "Widget", price: 9.99, inStock: true },
  { name: "Gadget", price: 19.99, inStock: false },
  { name: "Sprocket", price: 14.99, inStock: true },
];

// map: transform each element
const names: readonly string[] = products.map((p) => p.name);

// filter: keep only matching elements
const available: readonly Product[] = products.filter((p) => p.inStock);

// reduce: aggregate into a single value
const total: number = products.reduce(
  (sum, p) => sum + p.price,
  0
);

// Compose them!
const totalAvailableValue = (items: readonly Product[]): number =>
  items
    .filter((p) => p.inStock)
    .map((p) => p.price)
    .reduce((sum, price) => sum + price, 0);`,
    note: 'Prefer `map`/`filter`/`reduce` over `for`/`while` loops. They signal intent, avoid off-by-one errors, and compose cleanly.',
  },
  {
    id: 'closures-factories',
    title: 'Closures & Factory Functions',
    blurb:
      'A closure captures variables from its lexical scope. Factory functions use closures to return configured functions — the `(config) => (input) => result` pattern replaces classes.',
    code: `// Factory: (config) => (input) => result — "no classes"
const createCounter = (initial: number) => {
  let count = initial; // captured in closure
  return {
    inc: (): number => { count = count + 1; return count; },
    dec: (): number => { count = count - 1; return count; },
    reset: (): number => { count = initial; return count; },
  } as const;
};

const counter = createCounter(0);
counter.inc(); // 1
counter.inc(); // 2
counter.reset(); // 0

// More idiomatic: factory returning pure functions
const createFormValidator =
  (minLength: number, maxLength: number) =>
  (value: string): { readonly valid: boolean; readonly error?: string } => {
    if (value.length < minLength) return { valid: false, error: \`Min \${minLength} chars\` };
    if (value.length > maxLength) return { valid: false, error: \`Max \${maxLength} chars\` };
    return { valid: true };
  };

const validateUsername = createFormValidator(3, 20);
validateUsername("Pi"); // { valid: false, error: "Min 3 chars" }`,
    note: 'Factory functions + closures give you encapsulated state and configuration without `class` or `this`. Perfect for React hooks too.',
  },
  {
    id: 'discriminated-unions',
    title: 'Discriminated Unions for Results',
    blurb:
      'Instead of throwing exceptions, use discriminated unions (a "kind" tag) to model success and failure. This makes error handling explicit, type-safe, and impossible to ignore.',
    code: `// Discriminated union — a "tag" distinguishes variants
type Result<S, E = string> =
  | { readonly kind: "ok"; readonly value: S }
  | { readonly kind: "err"; readonly error: E };

const ok = <S>(value: S): Result<S, never> =>
  ({ kind: "ok", value });

const err = <E>(error: E): Result<never, E> =>
  ({ kind: "err", error });

// Usage: parse instead of throw
const parseJson = <T>(raw: string): Result<T> => {
  try {
    return ok(JSON.parse(raw) as T);
  } catch (e) {
    return err(e instanceof Error ? e.message : "Invalid JSON");
  }
};

// Pattern-match the result
const result = parseJson<{ name: string }>('{"name":"Pi"}');
if (result.kind === "ok") {
  console.log(result.value.name.toUpperCase()); // "PI"
} else {
  console.error(result.error);
}`,
    note: 'Discriminated unions force callers to handle both outcomes. TypeScript narrows the type after the `kind` check — no `try/catch` at every call site.',
  },
];
