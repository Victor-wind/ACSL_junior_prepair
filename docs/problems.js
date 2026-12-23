// Problem set. Statements and data from American Computer Science League
// (ACSL) Junior Division contests, used here for practice.
// samples -> used by "Run"; tests -> official test data, added on "Submit".
window.PROBLEMS = [
  {
    id: "number-transformation",
    title: "Number Transformation",
    contest: "2019-2020 · Contest #1",
    difficulty: "Easy",
    tags: ["Math", "String"],
    func: "solve",
    description: `
<p>You are given a positive integer <code>N</code>, a position <code>P</code> in that integer, and a
transition integer <code>D</code>. Transform <code>N</code> as follows:</p>
<ul>
  <li>If the <code>P</code>-th digit of <code>N</code> <b>from the right</b> is 0–4, add <code>D</code> to it.
      Replace the <code>P</code>-th digit by the <b>units digit</b> of the sum.
      Then replace all digits to the right of the <code>P</code>-th digit by 0.</li>
  <li>If the <code>P</code>-th digit is 5–9, subtract <code>D</code> from it. Replace the <code>P</code>-th digit by
      the <b>leftmost digit of the absolute value</b> of the difference.
      Then replace all digits to the right of the <code>P</code>-th digit by 0.</li>
</ul>
<p><b>Example 1:</b> <code>N = 7145032, P = 2, D = 8</code>. The 2nd digit from the right is 3; 3 + 8 = 11,
so replace the 3 with 1 → 7145012, then zero the digits to the right → <code>7145010</code>.</p>
<p><b>Example 2:</b> <code>N = 1540670, P = 3, D = 54</code>. The 3rd digit from the right is 6; |6 − 54| = 48,
so replace the 6 with 4 → 1540470, then zero the digits to the right → <code>1540400</code>.</p>
<h4>Input</h4>
<p>One line containing three positive integers <code>N P D</code> separated by spaces.
<code>N &lt; 10<sup>15</sup></code>. No input causes an output with a leading 0.</p>
<h4>Output</h4>
<p>Return the transformed number (as an <code>int</code> or a <code>str</code>).</p>`,
    starter: `def solve(line: str):
    # line looks like "124987 2 3"  ->  N P D
    n, p, d = line.split()
    p, d = int(p), int(d)

    # TODO: transform n and return the result
    return n
`,
    samples: [
      { input: "124987 2 3", output: "124950" },
      { input: "540670 3 9", output: "540300" },
      { input: "7145042 2 8", output: "7145020" },
      { input: "124987 2 523", output: "124950" },
      { input: "4386709 1 2", output: "4386707" },
    ],
    tests: [
      { input: "4318762 4 3", output: "4315000" },
      { input: "72431685 1 7", output: "72431682" },
      { input: "123456789 7 8", output: "121000000" },
      { input: "9876543210 10 25", output: "1000000000" },
      { input: "314159265358 8 428", output: "314140000000" },
    ],
    hints: [
      "Work with N as a string — then 'the P-th digit from the right' is just index len(N) - P.",
      "D can have several digits (e.g. 523), so the difference can be large and negative: |8 - 523| = 515 → keep the 5.",
      "Everything after the changed digit becomes '0' * (P - 1).",
    ],
    solution: String.raw`def solve(line: str):
    n, p, d = line.split()
    p, d = int(p), int(d)
    i = len(n) - p                 # index of the P-th digit from the right
    digit = int(n[i])
    if digit <= 4:
        new = str((digit + d) % 10)          # units digit of the sum
    else:
        new = str(abs(digit - d))[0]         # leftmost digit of |difference|
    return n[:i] + new + "0" * (p - 1)
`,
  },
  {
    id: "string-stats",
    title: "String Stats",
    contest: "2018-2019 · Contest #2",
    difficulty: "Easy",
    tags: ["String", "Counting"],
    func: "solve",
    description: `
<p>Given a sentence (up to 1024 characters long), compute these five statistics, in order:</p>
<ol>
  <li>The number of <b>different letters</b> (1 to 26). Uppercase and lowercase count as the same letter.</li>
  <li>The number of <b>vowels</b>. Vowels are the letters a, e, i, o and u.</li>
  <li>The number of <b>uppercase letters</b>.</li>
  <li>The number of times that the <b>most frequent letter</b> appears. There is no distinction between
      lowercase and uppercase letters.</li>
  <li>The <b>longest word</b> in the sentence. If there is a tie, return the one that appears first when sorting
      these words alphabetically without regard to case.</li>
</ol>
<h4>Input</h4>
<p>One line containing a sentence.</p>
<h4>Output</h4>
<p>Return a <b>list of the five values</b>, e.g. <code>[25, 19, 3, 6, "Roxanne"]</code>.</p>`,
    starter: `def solve(line: str):
    different = 0
    vowels = 0
    upper = 0
    most_frequent = 0
    longest = ""

    # TODO

    return [different, vowels, upper, most_frequent, longest]
`,
    samples: [
      {
        input: "The quick brown fox, named Roxanne, jumped over Bruno, a lazy dog.",
        output: "25\n19\n3\n6\nRoxanne",
      },
    ],
    tests: [
      {
        input: "The 2019 All-Star Competition is at Wayne Hills HS in Wayne, New Jersey.",
        output: "16\n19\n11\n7\nCompetition",
      },
    ],
    hints: [
      "Only letters count — skip digits, spaces and punctuation (str.isalpha()).",
      "Punctuation sticks to words: 'Roxanne,' must become 'Roxanne' before measuring length.",
      "Tie on longest word → sort the candidates with key=str.lower and take the first.",
    ],
    solution: String.raw`import re
from collections import Counter

def solve(line: str):
    letters = [c.lower() for c in line if c.isalpha()]
    counts = Counter(letters)
    words = re.findall(r"[A-Za-z]+", line)
    longest_len = max(len(w) for w in words)
    longest = sorted((w for w in words if len(w) == longest_len), key=str.lower)[0]
    return [
        len(counts),                                  # different letters
        sum(1 for c in letters if c in "aeiou"),      # vowels
        sum(1 for c in line if c.isupper()),          # uppercase letters
        max(counts.values()),                         # most frequent letter count
        longest,                                      # longest word
    ]
`,
  },
  {
    id: "duplicates",
    title: "Duplicates",
    contest: "2017-2018 · Contest #4",
    difficulty: "Medium",
    tags: ["Array", "Simulation", "Sorting"],
    func: "solve",
    description: `
<p>Consider a sorted array containing the letters of COMPUTER:</p>
<pre class="cells">C E M O P R T …</pre>
<p>When a letter is added, insert it in the correct sorted place, shifting the other letters.
If the letter is already in the array, insert it <b>before</b> the existing occurrence.
Continuing the example, add the letters B, A, T (new letter in brackets):</p>
<pre class="cells">Add B: [B] C E M O P R T
Add A: [A] B C E M O P R T
Add T:  A B C E M O P R [T] T</pre>
<h4>Input</h4>
<p>One line: a positive number <code>N</code>, a space, then a string. Starting from an <b>empty</b> array,
insert each letter of the string one at a time. Ignore non-letters and convert lowercase letters to uppercase.</p>
<h4>Output</h4>
<p>Return <b>how many different letters occupied the N-th element</b> of the array (1-based) while the string was processed.</p>
<p>For example, <code>"2 Computer"</code> returns 3: position 2 held O, then M, and finally E.
<code>"2 COMPUTER bat"</code> returns 5: position 2 held O, M, E, C and B.</p>`,
    starter: `def solve(line: str):
    n, text = line.split(" ", 1)
    n = int(n)
    arr = []

    # TODO: insert each letter in sorted order and track arr[n - 1]

    return 0
`,
    samples: [
      { input: "2 Computer", output: "3" },
      { input: "2 COMPUTER bat", output: "5" },
      { input: "3 COMPUTER", output: "2" },
      { input: "4 ACSL is fun", output: "3" },
      { input: "9 the xylophone", output: "4" },
    ],
    tests: [
      { input: "3 python", output: "4" },
      { input: "3 computers", output: "2" },
      { input: "7 the quick brown fox", output: "6" },
      { input: "9 she sells sea shells by the sea shore", output: "4" },
      { input: "5 american computer science league", output: "5" },
    ],
    hints: [
      "Position N only exists once the array has at least N letters.",
      "Check position N after every single insertion, and collect what you see in a set.",
      "Inserting 'before the existing occurrence' is exactly bisect.insort_left — or a loop that stops at the first element >= the new letter.",
    ],
    solution: String.raw`import bisect

def solve(line: str):
    n, text = line.split(" ", 1)
    n = int(n)
    arr, seen = [], set()
    for ch in text.upper():
        if not ch.isalpha():
            continue
        bisect.insort_left(arr, ch)       # before any equal letter
        if len(arr) >= n:
            seen.add(arr[n - 1])
    return len(seen)
`,
  },
  {
    id: "acsl-abc",
    title: "ACSL ABC",
    contest: "2015-2016 · Contest #3",
    difficulty: "Medium",
    tags: ["Backtracking", "Brute Force", "Grid"],
    func: "solve",
    description: `
<p><i>Easy as ABC</i> is a puzzle game by Wei-Hwa Huang. The letters A, B and C are placed in a
3 × 3 grid so that each letter appears <b>exactly once in each row and each column</b>.
Some letters are already placed at the start of the game. Cells are numbered:</p>
<div class="grids">
  <table class="grid"><tr><td>1</td><td>2</td><td>3</td></tr><tr><td>4</td><td>5</td><td>6</td></tr><tr><td>7</td><td>8</td><td>9</td></tr></table>
  <table class="grid"><tr><td>A</td><td></td><td>C</td></tr><tr><td></td><td></td><td></td></tr><tr><td></td><td>A</td><td></td></tr></table>
  <table class="grid"><tr><td>A</td><td>B</td><td>C</td></tr><tr><td>B</td><td>C</td><td>A</td></tr><tr><td>C</td><td>A</td><td>B</td></tr></table>
</div>
<p>Left: cell numbers. Middle: Sample 1 (<code>3, 1, A, 3, C, 8, A</code>). Right: its solution.</p>
<h4>Input</h4>
<p>One line: the number of starting letters, followed by each letter's cell number and the letter,
all separated by commas. Note: the official test data contains a typo (a period instead of a comma) — parse robustly!</p>
<h4>Output</h4>
<p>Return the completed grid as a 9-character string in cell order 1–9, e.g. <code>"ABCBCACAB"</code>.</p>`,
    starter: `def solve(line: str):
    # line looks like "3, 1, A, 3, C, 8, A"
    parts = [p.strip() for p in line.split(",")]
    count = int(parts[0])
    grid = [""] * 9

    # TODO: place the given letters, then fill the rest

    return "".join(grid)
`,
    samples: [
      { input: "3, 1, A, 3, C, 8, A", output: "ABCBCACAB" },
      { input: "3, 1, A, 6, C, 8, B", output: "ACBBACCBA" },
      { input: "3, 1, B, 6, B, 9, C", output: "BCACABABC" },
      { input: "2, 1, C, 5, B", output: "CABABCBCA" },
      { input: "2, 3, B, 7, A", output: "CABBCAABC" },
    ],
    tests: [
      { input: "4, 1, A, 2, B, 8, A. 9, B", output: "ABCBCACAB" },
      { input: "3, 1, A, 2, B, 9, A", output: "ABCCABBCA" },
      { input: "3, 3, C, 6, B, 7, C", output: "BACACBCBA" },
      { input: "2, 7, A, 6, C", output: "CBABACACB" },
      { input: "2, 1, C, 6, A", output: "CABBCAABC" },
    ],
    hints: [
      "Each row is a permutation of 'ABC' — there are only 6 of them.",
      "Three rows chosen from 6 permutations is just 216 combinations: try them all and keep the one with valid columns that matches the given letters.",
      "Split the input on commas, periods and spaces (re.split(r'[,.\\s]+', line)) to survive the typo in test 1.",
    ],
    solution: String.raw`import re
from itertools import permutations, product

def solve(line: str):
    tokens = [t for t in re.split(r"[,.\s]+", line) if t]
    count = int(tokens[0])
    given = {int(tokens[1 + 2 * k]) - 1: tokens[2 + 2 * k] for k in range(count)}

    rows = ["".join(p) for p in permutations("ABC")]
    for r1, r2, r3 in product(rows, repeat=3):
        grid = r1 + r2 + r3
        columns_ok = all(len({grid[c], grid[c + 3], grid[c + 6]}) == 3 for c in range(3))
        if columns_ok and all(grid[i] == letter for i, letter in given.items()):
            return grid
    return "NO SOLUTION"
`,
  },
];
