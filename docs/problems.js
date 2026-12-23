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
  {
    id: "acsl-scrabble",
    title: "ACSL Scrabble",
    contest: "2013-2014 · Contest #1",
    difficulty: "Easy",
    tags: ["Math", "Simulation"],
    func: "solve",
    description: `
<p>ACSL Scrabble is a lettered tile game played on a 4 × 10 board. The squares are numbered:</p>
${(() => {
  const kind = (s) => (s % 3 === 0 && s % 2 === 1) ? "dl" : s % 5 === 0 ? "tl" : s % 7 === 0 ? "dw" : s % 8 === 0 ? "tw" : "";
  let h = '<table class="grid board">';
  for (let r = 0; r < 4; r++) {
    h += "<tr>";
    for (let c = 1; c <= 10; c++) { const s = r * 10 + c; h += `<td class="${kind(s)}">${s}</td>`; }
    h += "</tr>";
  }
  return h + "</table>";
})()}
<p class="legend"><span class="dl">Double Letter</span> <span class="tl">Triple Letter</span> <span class="dw">Double Word</span> <span class="tw">Triple Word</span></p>
<ul>
  <li>Squares that are <b>every other multiple of 3</b> (3, 9, 15, …) are <b>Double Letter</b> squares.</li>
  <li>Multiples of <b>5</b> not used above are <b>Triple Letter</b> squares.</li>
  <li>Multiples of <b>7</b> not used above are <b>Double Word</b> squares.</li>
  <li>Multiples of <b>8</b> not used above are <b>Triple Word</b> squares.</li>
</ul>
<p>Letter values: A, E = 1 · D, R = 2 · B, M = 3 · V, Y = 4 · J, X = 8.</p>
<p>A 4-letter word is placed <b>horizontally</b> starting at the given square (it never runs off the end of a row,
and it never covers more than one word multiplier).</p>
<h4>Input</h4>
<p>One line: the 4 letters of the word, then the starting square, separated by commas, e.g. <code>"J, A, V, A, 1"</code>.</p>
<h4>Output</h4>
<p>Return the total points scored by the word.</p>`,
    starter: `def solve(line: str):
    parts = [p.strip() for p in line.split(",")]
    letters = parts[:4]
    start = int(parts[4])

    # TODO: score each letter on squares start .. start + 3
    return 0
`,
    samples: [
      { input: "J, A, V, A, 1", output: "18" },
      { input: "J, A, V, A, 2", output: "17" },
      { input: "J, A, V, A, 4", output: "32" },
      { input: "J, A, V, A, 12", output: "30" },
      { input: "J, A, V, A, 21", output: "66" },
    ],
    tests: [
      { input: "X, R, A, Y, 3", output: "25" },
      { input: "X, R, A, Y, 12", output: "38" },
      { input: "X, R, A, Y, 27", output: "62" },
      { input: "X, R, A, Y, 31", output: "48" },
      { input: "X, R, A, Y, 35", output: "31" },
    ],
    hints: [
      "'Every other multiple of 3' means the odd multiples: square % 3 == 0 and square % 2 == 1.",
      "Check the rules in order (double letter, triple letter, double word, triple word) with if / elif, so a square only gets the first rule that matches — e.g. 15 is a double letter, not a triple letter.",
      "Letter multipliers apply to one letter; the word multiplier applies to the total, after all four letters are added.",
    ],
    solution: String.raw`VALUE = {"A": 1, "E": 1, "D": 2, "R": 2, "B": 3, "M": 3,
         "V": 4, "Y": 4, "J": 8, "X": 8}

def solve(line: str):
    parts = [p.strip() for p in line.split(",")]
    letters, start = parts[:4], int(parts[4])
    total, word_mult = 0, 1
    for k, ch in enumerate(letters):
        square = start + k
        points = VALUE[ch.upper()]
        if square % 3 == 0 and square % 2 == 1:   # double letter
            points *= 2
        elif square % 5 == 0:                     # triple letter
            points *= 3
        elif square % 7 == 0:                     # double word
            word_mult = 2
        elif square % 8 == 0:                     # triple word
            word_mult = 3
        total += points
    return total * word_mult
`,
  },
  {
    id: "print-formatting",
    title: "Print Formatting",
    contest: "2013-2014 · Contest #2",
    difficulty: "Medium",
    tags: ["String", "Parsing"],
    func: "solve",
    description: `
<p>In the ACSL programming language, output is formatted with the command <code>FORMAT string, value</code>.
The string is a series of <code>&amp;</code>'s that may have embedded characters:</p>
<table class="spec">
  <tr><th>String</th><th>Value</th><th>Result</th></tr>
  <tr><td><code>&amp;&amp;&amp;&amp;</code></td><td>25</td><td>The 4 &amp;'s define a field of 4 characters. The value is right-justified and
    <code>*</code>'s fill the field on the left → <code>**25</code></td></tr>
  <tr><td><code>&amp;,&amp;&amp;&amp;&amp;&amp;</code></td><td>12345</td><td>A comma anywhere in the string inserts a comma after every third digit
    (starting on the right) when another digit follows → <code>*12,345</code></td></tr>
  <tr><td><code>$&amp;&amp;&amp;&amp;</code></td><td>123</td><td>The <code>$</code> is placed immediately left of the value. No <code>*</code>'s are printed
    and no spaces are allowed → <code>$123</code></td></tr>
  <tr><td><code>*$&amp;&amp;&amp;&amp;&amp;&amp;</code></td><td>123</td><td><code>*$</code> fills the leading blank spaces with <code>*</code>'s and inserts the <code>$</code>
    as above → <code>***$123</code></td></tr>
  <tr><td><code>&amp;&amp;&amp;&amp;-</code></td><td>123</td><td>A <code>-</code> at the end prints <code>-</code> after negative numbers and <code>*</code> after positive
    numbers, with <code>*</code>'s filling on the left → <code>*123*</code></td></tr>
</table>
<h4>Input</h4>
<p>One line: the format string, a comma, then an integer value, e.g. <code>"&amp;&amp;&amp;&amp;-, -123"</code>.
Careful: the format string itself may contain a comma.</p>
<h4>Output</h4>
<p>Return the formatted value as a string.</p>`,
    starter: `def solve(line: str):
    # the LAST comma separates the format string from the value
    pattern, value = line.rsplit(",", 1)
    pattern = pattern.strip()
    value = int(value)

    # TODO
    return ""
`,
    samples: [
      { input: "&&&&&&, 456", output: "***456" },
      { input: "&&&&&&,&, 1000000", output: "1,000,000" },
      { input: "$&&&&, 123", output: "$123" },
      { input: "*$&&&&, 123", output: "*$123" },
      { input: "&&&&-, -123", output: "*123-" },
    ],
    tests: [
      { input: "&&&&, 4", output: "***4" },
      { input: "&&&&&&-, -256", output: "***256-" },
      { input: "*$&&&&&&&, 1024", output: "***$1024" },
      { input: "&&,&&&&, 2840", output: "**2,840" },
      { input: "$&&&, 10", output: "$10" },
    ],
    hints: [
      "Split on the LAST comma: line.rsplit(',', 1). A plain split(',') breaks on patterns like '&&,&&&&'.",
      "The number of *'s is (number of &'s) − (number of digits). Commas, $ and - don't take up & positions.",
      "Python can insert the commas for you: f'{12345:,}' gives '12,345'.",
      "Handle the patterns by their special characters: starts with '*$', starts with '$', ends with '-', or plain.",
    ],
    solution: String.raw`def solve(line: str):
    pattern, value = line.rsplit(",", 1)     # the pattern may contain commas
    pattern, value = pattern.strip(), int(value)

    digits = str(abs(value))
    stars = "*" * max(0, pattern.count("&") - len(digits))
    body = f"{abs(value):,}" if "," in pattern else digits

    if pattern.startswith("*$"):
        return stars + "$" + body
    if pattern.startswith("$"):
        return "$" + body
    if pattern.endswith("-"):
        return stars + body + ("-" if value < 0 else "*")
    return stars + body
`,
  },
  {
    id: "acsl-fanorona",
    title: "ACSL Fanorona",
    contest: "2013-2014 · Contest #3",
    difficulty: "Hard",
    tags: ["Grid", "Simulation", "Game"],
    func: "solve",
    description: `
<p>ACSL Fanorona is a board game for two players with black and white pieces on a 5 × 5 grid of lines.
Pieces sit where the lines cross, at locations numbered 1–25. This is the start of a game (13 is empty):</p>
${(() => {
  const black = new Set([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 14]);
  const g = 46, o = 26;
  let s = `<svg class="board-svg" viewBox="0 0 ${o * 2 + g * 4} ${o * 2 + g * 4}" width="240">`;
  for (let i = 0; i < 5; i++) {
    s += `<line x1="${o}" y1="${o + i * g}" x2="${o + 4 * g}" y2="${o + i * g}"/>`;
    s += `<line x1="${o + i * g}" y1="${o}" x2="${o + i * g}" y2="${o + 4 * g}"/>`;
  }
  for (let n = 1; n <= 25; n++) {
    const x = o + ((n - 1) % 5) * g, y = o + Math.floor((n - 1) / 5) * g;
    const cls = n === 13 ? "empty" : black.has(n) ? "black" : "white";
    s += `<circle class="${cls}" cx="${x}" cy="${y}" r="15"/><text x="${x}" y="${y + 4}" class="${cls}">${n}</text>`;
  }
  return s + "</svg>";
})()}
<p>A piece moves <b>one space only</b>, up, down, left or right along the lines, onto an <b>empty</b> space.
If you can capture, you <b>must</b>. You capture a piece, or an unbroken line of pieces, in two ways:</p>
<ul>
  <li><b>Approach:</b> move directly <i>towards</i> them so your piece ends up next to them.
      Moving white 18 up to 13 captures black 8 and 3.</li>
  <li><b>Withdrawal:</b> move directly <i>away</i> from them when your piece was already next to them.
      Moving white 12 right to 13 captures black 11.</li>
</ul>
<p>Every black piece in the unbroken line (in the direction of the capture) is captured.</p>
<h4>Input</h4>
<p>One line: the number of white pieces and their locations, then the number of black pieces and their locations,
e.g. <code>"3, 12, 17, 22, 3, 9, 14, 10"</code>.</p>
<h4>Output</h4>
<p>It is white's turn. Return the locations of the captured black pieces in increasing order, separated by
<code>", "</code> (e.g. <code>"14, 15"</code>), or <code>"NONE"</code> if no capture is possible.
There is never more than one possible capturing move.</p>`,
    starter: `def solve(line: str):
    nums = [int(x) for x in line.split(",")]
    n_white = nums[0]
    white = set(nums[1:1 + n_white])
    n_black = nums[1 + n_white]
    black = set(nums[2 + n_white:2 + n_white + n_black])

    # TODO: try every white move; look for approach / withdrawal captures
    return "NONE"
`,
    samples: [
      { input: "3, 12, 17, 22, 3, 9, 14, 10", output: "14" },
      { input: "3, 12, 17, 22, 3, 9, 14, 15", output: "14, 15" },
      { input: "3, 12, 17, 22, 3, 16, 9, 5", output: "16" },
      { input: "3, 12, 17, 22, 3, 5, 15, 20", output: "NONE" },
      { input: "3, 12, 17, 22, 3, 3, 18, 19", output: "18, 19" },
    ],
    tests: [
      { input: "3, 9, 17, 21, 3, 2, 23, 25", output: "23" },
      { input: "3, 9, 16, 18, 3, 2, 23, 25", output: "23" },
      { input: "4, 9, 13, 16, 18, 4, 2, 5, 23, 25", output: "NONE" },
      { input: "4, 9, 13, 18, 21, 4, 2, 5, 23, 24", output: "23, 24" },
      { input: "3, 8, 9, 22, 3, 23, 24, 25", output: "23, 24, 25" },
    ],
    hints: [
      "Convert a location to (row, col) with divmod(location - 1, 5), and back with row * 5 + col + 1. Working in rows and columns stops moves from 'wrapping' from one row to the next.",
      "For a white piece at (r, c) moving in direction (dr, dc) to an empty square: approach captures start at (r + 2·dr, c + 2·dc); withdrawal captures start at (r − dr, c − dc) and go the other way.",
      "From the starting square, keep stepping in the same direction while the square holds a black piece — that whole run is captured.",
    ],
    solution: String.raw`def solve(line: str):
    nums = [int(x) for x in line.split(",")]
    nw = nums[0]
    white = set(nums[1:1 + nw])
    nb = nums[1 + nw]
    black = set(nums[2 + nw:2 + nw + nb])

    def square(r, c):
        return r * 5 + c + 1 if 0 <= r < 5 and 0 <= c < 5 else None

    def black_run(r, c, dr, dc):
        run = []
        while square(r, c) in black:
            run.append(square(r, c))
            r, c = r + dr, c + dc
        return run

    for w in sorted(white):
        r, c = divmod(w - 1, 5)
        for dr, dc in ((-1, 0), (1, 0), (0, -1), (0, 1)):
            target = square(r + dr, c + dc)
            if target is None or target in white or target in black:
                continue
            approach = black_run(r + 2 * dr, c + 2 * dc, dr, dc)
            withdraw = black_run(r - dr, c - dc, -dr, -dc)
            for captured in (approach, withdraw):
                if captured:
                    return ", ".join(str(x) for x in sorted(captured))
    return "NONE"
`,
  },
  {
    id: "acsl-numble",
    title: "ACSL Numble",
    contest: "2013-2014 · Contest #4",
    difficulty: "Medium",
    tags: ["Combinatorics", "Brute Force"],
    func: "solve",
    description: `
<p><i>Numble</i> is a 1965 board game similar to Scrabble, but instead of forming words, players form
sequences of digits that follow arithmetic rules.</p>
<p>Each tile has a single digit, 1 through 9. A <b>word</b> in ACSL Numble is a string of digits in
numerical order from <b>high to low</b> (duplicate digits allowed) whose <b>digit sum is a multiple of 5</b>.
For example, <code>7611</code> and <code>76331</code> are valid words.</p>
<h4>Input</h4>
<p>One line: a string of 7 digit tiles (1–9), a comma, and the length of word to build, e.g. <code>"9678415, 6"</code>.</p>
<h4>Output</h4>
<p>Using the given tiles (each tile at most once), return the word of the stated length with the <b>largest digit sum
that is a multiple of 5</b>. If several different words tie, return all of them in increasing numerical order, separated
by <code>", "</code> (e.g. <code>"9777, 9876"</code>). If no word is possible, return <code>"NONE"</code>.</p>`,
    starter: `from itertools import combinations

def solve(line: str):
    tiles, length = [p.strip() for p in line.split(",")]
    length = int(length)

    # TODO: try every choice of 'length' tiles
    return "NONE"
`,
    samples: [
      { input: "9678415, 7", output: "9876541" },
      { input: "9678415, 6", output: "987641" },
      { input: "9678415, 5", output: "98765" },
      { input: "9678415, 4", output: "9876" },
      { input: "2678515, 3", output: "875" },
    ],
    tests: [
      { input: "4361842, 7", output: "NONE" },
      { input: "9143675, 6", output: "976431" },
      { input: "1473518, 5", output: "87541" },
      { input: "8264123, 4", output: "8642" },
      { input: "7439264, 3", output: "974" },
    ],
    hints: [
      "There are at most C(7, 3) = 35 ways to pick the tiles — just try all of them with itertools.combinations.",
      "A word is its tiles sorted high to low: ''.join(sorted(combo, reverse=True)).",
      "Collect the tied words in a set: picking two different tiles with the same digit gives the same word, and it should only appear once.",
    ],
    solution: String.raw`from itertools import combinations

def solve(line: str):
    tiles, length = [p.strip() for p in line.split(",")]
    length = int(length)

    best_sum, words = -1, set()
    for combo in combinations(tiles, length):
        total = sum(int(d) for d in combo)
        if total % 5 != 0:
            continue
        word = "".join(sorted(combo, reverse=True))
        if total > best_sum:
            best_sum, words = total, {word}
        elif total == best_sum:
            words.add(word)

    if not words:
        return "NONE"
    return ", ".join(sorted(words, key=int))
`,
  },
];
