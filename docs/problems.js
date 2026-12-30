// Problem set: ACSL Intermediate Division, 2015-16 through 2019-20.
// Statements and data are from American Computer Science League contests, used for practice.
// Generated file. samples -> "Run"; tests -> official test data, added on "Submit".
window.PROBLEMS = [
 {
  "id": "number-transformation-2019",
  "title": "Number Transformation",
  "contest": "2019-2020 · Contest #1",
  "difficulty": "Easy",
  "tags": [
   "Math",
   "String"
  ],
  "func": "solve",
  "description": "<div class=\"site-io\"><b>On this site</b> you write <code>solve(data)</code> for one test case at a time.<br><b>data</b>: one line: N and P separated by a space, e.g. <code>\"296351 5\"</code>.<br><b>return</b>: the transformed number.</div><span style=\"white-space: pre-wrap;\">PROBLEM: Given a positive integer (call it N) and a position in that integer (call it P)\ntransform N. To transform N, find the P<span><sup>th</sup></span>\n digit of N from the right. Replace each of the digits to the left of the P<span><sup>th</sup></span> digit by the sum of that digit and the P<span><sup>th</sup></span> digit. If the sum is greater than 9, use just the units digits (see the second example below). Replace each of the digits to the right of the P<span><sup>th</sup></span>\n digit by the absolute value of the difference between it and the P<span><sup>th</sup></span> digit. Do not change the P<span><sup>th</sup></span> digit.\n\nExample 1: N=102439, P=3. Answer is: (1+4)(0+4)(2+4)4(|3-4|)(|9-4|) =&gt; 546415\n\nExample 2: N=4329, P=1. Answer is: (4+9)(3+9)(2+9)9 =&gt; (13)(12)(11)9 =&gt; 3219\n\nINPUT: There will be 5 sets of data. Each set contains two positive integers: N and P. N will be less than 10<span><sup>15</sup></span>, and P will be valid. No input will cause an output to have a leading digit of 0. \n\nOUTPUT: The transformed value of each input set. The printed number may not have any\nspaces between the digits.</span>",
  "starter": "def solve(data: str):\n    # data: one line: N and P separated by a space, e.g. \"296351 5\"\n    # return: the transformed number\n    return \"\"\n",
  "samples": [
   {
    "input": "296351 5",
    "output": "193648"
   },
   {
    "input": "762184 3",
    "output": "873173"
   },
   {
    "input": "45873216 7",
    "output": "95322341"
   },
   {
    "input": "19750418 6",
    "output": "86727361"
   },
   {
    "input": "386257914 5",
    "output": "831752441"
   }
  ],
  "tests": [
   {
    "input": "4318672 4",
    "output": "2198216"
   },
   {
    "input": "35197545 1",
    "output": "80642095"
   },
   {
    "input": "975318642 9",
    "output": "924681357"
   },
   {
    "input": "9876543210 5",
    "output": "3210941234"
   },
   {
    "input": "314159265358 10",
    "output": "754315221114"
   }
  ],
  "hints": [
   "Work with N as a string; the P-th digit from the right is at index len(N) - P.",
   "Digits to the left use (digit + d) % 10; digits to the right use abs(digit - d)."
  ],
  "solution": "def solve(data):\n    n, p = data.split()\n    p = int(p)\n    i = len(n) - p\n    d = int(n[i])\n    left = \"\".join(str((int(c) + d) % 10) for c in n[:i])\n    right = \"\".join(str(abs(int(c) - d)) for c in n[i + 1:])\n    return left + n[i] + right\n"
 },
 {
  "id": "sameness-2019",
  "title": "Sameness",
  "contest": "2019-2020 · Contest #2",
  "difficulty": "Hard",
  "tags": [
   "String",
   "Simulation"
  ],
  "func": "solve",
  "description": "<div class=\"site-io\"><b>On this site</b> you write <code>solve(data)</code> for one test case at a time.<br><b>data</b>: one line: the two strings separated by a space.<br><b>return</b>: the ASF (an integer).</div><p>PROBLEM: Given 2 strings, separated by a space, calculate the ACSL Sameness Factor (ASF). Repeat the following 3 steps in order until no other deleting aligns like characters:</p><p>● Align the strings from left to right.</p><p>● Delete the like characters in the like locations from left to right.</p><p>● Proceeding from left to right, if the like location characters are not the same and deleting a character at a location in one of the strings which shifts the remaining characters to the left causes like characters to be at that location, delete those characters and any other like characters at like locations. If there is a case as in NAPE and ANTI where it is possible to delete a character at the same location in both strings, then delete it in the secondstring. Therefore, the A would be deleted and the NTI shifted to the left. Calculate the ACSL Sameness Factor by doing the following:</p><p>● Calculate the difference in the alphabetic locations from the aligned string characters in the second string to the  string character in the first string. B to D would add 2 to the ASF. D to B would add -2 to the ASF.</p><p>● If there are characters remaining in one of the strings, add the number of those characters to the ASF.</p><p><img src=\"img/60801924a4862-1619007780.JPG\" style=\"max-width:100%;height:auto;background:#fff\"/></p><p>INPUT: There will be 5 inputs. Each input will contain 2 strings separated by a space and each\nfewer than 200 characters.\n</p><p>OUTPUT: For each input, print the ASF as described above. </p>",
  "starter": "def solve(data: str):\n    # data: one line: the two strings separated by a space\n    # return: the ASF (an integer)\n    return \"\"\n",
  "samples": [
   {
    "input": "BLAMEABLENESSES BLAMELESSNESSES",
    "output": "-35"
   },
   {
    "input": "MEZZAMINES RAZZMATAZZ",
    "output": "-5"
   },
   {
    "input": "ABBREVIATIONS ABBREVIATORS",
    "output": "-4"
   },
   {
    "input": "ABCDEFGHIJKLMNO ABKCLDZZHQJWWLX",
    "output": "-86"
   },
   {
    "input": "ABCDEFGHIJKL ABXEWFRRH",
    "output": "-52"
   }
  ],
  "tests": [
   {
    "input": "MYARTLOLLIPOPS MYLARBALLOONS",
    "output": "23"
   },
   {
    "input": "MASSACHUSETTSBAYCOLONY MINUTEMANNATIONALHISTORICALPARK",
    "output": "27"
   },
   {
    "input": "LOWERMACTOWNSHIPPA CRANBERRYTOWNSHIPPA",
    "output": "11"
   },
   {
    "input": "AMERICANCOMPUTERSCIENCELEAGUE NATIONALACADEMICGAMESLEAGUE",
    "output": "68"
   },
   {
    "input": "ABCDEFGHIJK ABDCEFGKILKJMN",
    "output": "-9"
   }
  ],
  "hints": [
   "Repeat: delete all matching characters at matching positions, then find the first position where deleting one character (prefer the second string) makes the characters match.",
   "Finish with the sum of ord(first) − ord(second) over aligned positions, plus the number of leftover characters."
  ],
  "solution": "def solve(data):\n    a, b = data.split()\n    a, b = list(a), list(b)\n\n    def drop_like():\n        i = 0\n        while i < min(len(a), len(b)):\n            if a[i] == b[i]:\n                del a[i]; del b[i]\n            else:\n                i += 1\n\n    drop_like()\n    while True:\n        done = False\n        for i in range(min(len(a), len(b))):\n            if a[i] == b[i]:\n                continue\n            if i + 1 < len(b) and b[i + 1] == a[i]:      # deleting from the second string preferred\n                del b[i]; done = True; break\n            if i + 1 < len(a) and a[i + 1] == b[i]:\n                del a[i]; done = True; break\n        if not done:\n            break\n        drop_like()\n    m = min(len(a), len(b))\n    asf = sum(ord(a[i]) - ord(b[i]) for i in range(m))\n    return asf + (len(a) - m) + (len(b) - m)\n"
 },
 {
  "id": "veitch-2019",
  "title": "Veitch",
  "contest": "2019-2020 · Contest #3",
  "difficulty": "Medium",
  "tags": [
   "Boolean Algebra",
   "Bits"
  ],
  "func": "solve",
  "description": "<div class=\"site-io\"><b>On this site</b> you write <code>solve(data)</code> for one test case at a time.<br><b>data</b>: one line: a Boolean expression such as <code>\"AB+~AB+~A~B\"</code>.<br><b>return</b>: 4 hexadecimal digits, one per diagram row.</div><p><img src=\"img/608019aae1350-1619007914.JPG\" style=\"max-width:100%;height:auto;background:#fff\"/></p><p><b>PROBLEM</b>: Given a Boolean expression with at most 4 variables, describe its Veitch Diagram. Each\nBoolean expression will use just the OR operator to combine terms and the terms will be joined using just\nthe AND operator. Note that variables are eliminated from a term’s representation if the variable and its\nnegation are included in its grid representation. The Boolean expressions for the Veitch Diagrams in\nFigures #1 - #4 above are: 1) ~A 2) A~B 3) BC~D + ~BCD 4) AB~C + ~A~B~C D </p><p><b>EXAMPLE</b>: The expression AB + ~C + ~A~D fills the grid in the following way:</p><p><img src=\"img/608019cb9069a-1619007947.JPG\" style=\"max-width:100%;height:auto;background:#fff\"/> AB fills the 4 cells in Figure #5. ~C fills the 8 cells of Figure #6. ~A~D fills the 4 cells of Figure #7.\nFigure #8 shows all the X’s combined in one diagram. Changing the X’s in each row to 1’s and the\nblanks to 0’s in Figure #8, and then converting the digits to hexadecimal gives FD9B.</p><p><b>INPUT</b>: There will be 5 lines of input (for clarity 10 sample inputs are given). Each line will contain a\nvalid Boolean expression with at most 4 variables. Variables within a term will always be in alphabetical\norder.\n</p><p><b>OUTPUT</b>: For each line of input, print a representation of the entries of the Veitch diagram from top to\nbottom as a string of 4 hexadecimal values.</p>",
  "starter": "def solve(data: str):\n    # data: one line: a Boolean expression such as \"AB+~AB+~A~B\"\n    # return: 4 hexadecimal digits, one per diagram row\n    return \"\"\n",
  "samples": [
   {
    "input": "AB+~AB+~A~B",
    "output": "FF33"
   },
   {
    "input": "AB~C~D+AB~CD+~A~B~CD",
    "output": "8810"
   },
   {
    "input": "AB~C~D+~AB~C~D+A~B~C~D",
    "output": "9008"
   },
   {
    "input": "B~D+~B~D",
    "output": "F00F"
   },
   {
    "input": "~A~BD+~A~B~D",
    "output": "0033"
   }
  ],
  "tests": [
   {
    "input": "B~D+~A~BD+A~B~C",
    "output": "F0B8"
   },
   {
    "input": "~B~C+BCD+B~C~D",
    "output": "9699"
   },
   {
    "input": "A~C+ACD+~A~CD",
    "output": "8DD8"
   },
   {
    "input": "AB~D+~ABD+A~BD+~A~B~D",
    "output": "C3C3"
   },
   {
    "input": "B~D+~A~CD+~A~B~C~D",
    "output": "F111"
   },
   {
    "input": "~A~B+AB+~CD+C~D",
    "output": "EDB7"
   },
   {
    "input": "B~D+AC+~A~B+CD",
    "output": "F677"
   },
   {
    "input": "~ABD+~BCD+D",
    "output": "0FF0"
   },
   {
    "input": "~A~BD+~A~BD+AC+BD",
    "output": "4F74"
   },
   {
    "input": "~ABC~D+A~B~C~D+~A~B~C",
    "output": "2019"
   }
  ],
  "hints": [
   "Columns, left to right: A~C, AC, ~AC, ~A~C. Rows, top to bottom: B~D, BD, ~BD, ~B~D.",
   "A cell is 1 when every literal of at least one term is true in that cell. Each row of 4 bits is one hex digit."
  ],
  "solution": "import re\n\n\ndef solve(data):\n    cols = [(\"A\", \"~C\"), (\"A\", \"C\"), (\"~A\", \"C\"), (\"~A\", \"~C\")]\n    rows = [(\"B\", \"~D\"), (\"B\", \"D\"), (\"~B\", \"D\"), (\"~B\", \"~D\")]\n    terms = [re.findall(r\"~?[A-D]\", t) for t in data.replace(\" \", \"\").split(\"+\") if t]\n    out = \"\"\n    for rb, rd in rows:\n        bits = \"\"\n        for ca, cc in cols:\n            cell = {ca, cc, rb, rd}\n            bits += \"1\" if any(all(lit in cell for lit in term) for term in terms) else \"0\"\n        out += \"%X\" % int(bits, 2)\n    return out\n"
 },
 {
  "id": "patolli-2019",
  "title": "Patolli",
  "contest": "2019-2020 · Contest #4",
  "difficulty": "Hard",
  "tags": [
   "Simulation",
   "Grid"
  ],
  "func": "solve",
  "description": "<div class=\"site-io\"><b>On this site</b> you write <code>solve(data)</code> for one test case at a time.<br><b>data</b>: one line: 3 opponent locations, 3 player locations, r, then r die rolls.<br><b>return</b>: the player's marker locations in increasing order, or <code>GAME OVER</code>.</div><p>PROBLEM: Given the grid below for the game of ACSL Patolli, utilize the following rules to play the\ngame. All rules must be applied in the sequential order listed.</p><p> 1. There are 2 players. Each player has 3 markers.\n</p><p>2. The markers move according to the roll of a die (1 – 6).\n</p><p>3. Markers move in numerical order around the grid.\n</p><p>4. If, on a die roll, a marker lands on an occupied location, then that marker loses its turn and remains at\nits previous location.\n</p><p>5. A marker can jump over another marker on its way to finish its move.\n</p><p>6. A marker finishes its way around the grid when it lands on location 52. It is then removed from the\nboard. A move can’t take a marker beyond location 52. If it does, the marker remains at its previous\nlocation.\n</p><p>7. If, on a die roll, a marker lands on an unoccupied location that is a prime number, the marker then\nmoves six locations forward. However, it stops immediately before any occupied location.\n</p><p>8. If, on a die roll, a marker lands on an unoccupied location that is a perfect square greater than 4, the\nmarker then moves 6 locations backwards. However, it stops immediately before any occupied\nlocation.\n</p><p>9. If, on a die roll, a marker lands on an unoccupied location that is neither a prime number nor a perfect\nsquare, then determine if the marker made at least one horizontal move followed by at least one\nvertical move (such as going from 6 to 8, 11 to 13, 26 to 28 … but not 2 to 4 or 30 to 32). In that\ncase, the marker can only land on a location on its path that is a multiple of the die roll value even if it\nmoves a smaller distance than the die roll value. However, if all the locations in its path that are\nmultiples are occupied, then the marker does not move from its current location. The rules listed in\n#7 and #8 do not apply when using #9.</p><p><img src=\"img/60801a9a3a6a3-1619008154.JPG\" style=\"max-width:100%;height:auto;background:#fff\"/></p><p>\nFor this program all of the marker moves will be by the player’s marker at the lowest numbered location.\n</p><p>Using Sample #1, the 3 opponent’s markers are at Locations #4, 14 and 24. The player’s markers are at\nLocations #1, 8 and 12. There will be 6 die rolls. The first die roll is a 6. Being the lowest numbered\nmarker, the marker at Location #1 moves to Location #7. 7 is a prime number. The marker should move\n6 locations forward but is blocked at Location #8. It stays at Location #7. The next roll is a 3. The\nmarker at Location #7 stops at Location #10. The lowest numbered player marker is at Location #8. The\nnext die roll is a 5. The marker moves to Location #13. 13 is prime, so the marker should move 6\nlocations forward, but is blocked at 14. It stays at Location #13. The next die roll is a 1. The lowest\nplayer marker is at Location #10. The marker moves to\nLocation #11. 11 is a prime number so it tries to move forward 6 spaces, but is blocked by the player’s\nmarker at Location #12 so it stays at location #11. The lowest numbered player marker is a Location #11.\nThe next die roll is a 5. It moves to Location #16 which is a perfect square so it tries to move 6 spaces\nbackward, but is blocked at location #14 so it stops at Location #15. The last die roll is a 6 so it tries to\nmove the marker at Location #12 to Location #18, but the move goes from at least 1 horizontal move (16\nto 17) to at least 1 vertical move (17 to 18) so the marker must land on a multiple of 6. It stops at location\n#18. </p><p>INPUT: There will be 5 lines of input. Each line will contain the 3 values giving the locations of the\nopponent’s markers on the board. That will be followed by the location of the 3 player’s markers. That\nwill be followed by an integer, r, giving the number of die rolls followed by the value of those die rolls.\n</p><p>OUTPUT: For each line of input, print the location numbers of the player’s markers on the grid in\nnumerical order. If there are no player’s markers on the grid, print GAME OVER.</p>",
  "starter": "def solve(data: str):\n    # data: one line: 3 opponent locations, 3 player locations, r, then r die rolls\n    # return: the player's marker locations in increasing order, or GAME OVER\n    return \"\"\n",
  "samples": [
   {
    "input": "4 14 24 1 8 12 6 6 3 5 1 5 6",
    "output": "13 15 18"
   },
   {
    "input": "14 28 31 10 20 24 7 6 6 5 5 6 2 4",
    "output": "26 29 30"
   },
   {
    "input": "5 30 33 3 20 24 8 6 6 6 5 6 3 4 6",
    "output": "20 23 24"
   },
   {
    "input": "4 11 15 2 8 20 5 5 2 5 1 6",
    "output": "14 16 20"
   },
   {
    "input": "45 50 48 42 46 40 6 3 2 6 5 4 1",
    "output": "44 46 47"
   }
  ],
  "tests": [
   {
    "input": "37 41 47 35 43 48 6 5 5 6 5 4 2",
    "output": "49 50"
   },
   {
    "input": "13 29 39 15 21 31 10 4 5 2 4 6 6 5 5 6 5",
    "output": "34 35 36"
   },
   {
    "input": "43 47 40 28 30 32 10 5 3 2 6 1 5 2 6 3 2",
    "output": "37 38 39"
   },
   {
    "input": "1 5 10 2 12 8 12 5 5 4 4 3 3 2 2 1 1 6 6",
    "output": "9 11 12"
   },
   {
    "input": "20 25 15 30 18 24 16 6 6 4 5 2 1 6 4 2 3 6 5 4 5 3 1",
    "output": "32 33 35"
   }
  ],
  "hints": [
   "Always move the player's marker at the lowest location.",
   "Store each location's (row, col) on the board picture so you can tell when a move turns from horizontal to vertical (rule 9).",
   "Apply the rules in order: occupied → lose the turn; past 52 → stay; prime → +6 (stop before an occupied square); square > 4 → −6; otherwise rule 9."
  ],
  "solution": "PAT_LAYOUT = {1: (0, 4), 52: (0, 5), 2: (1, 4), 51: (1, 5)}\nfor c, v in enumerate([7, 6, 5, 4, 3, 50, 49, 48, 47, 46]): PAT_LAYOUT[v] = (2, c)\nfor c, v in enumerate([8, 9, 10, 11, 12, 41, 42, 43, 44, 45]): PAT_LAYOUT[v] = (3, c)\nfor c, v in enumerate([17, 16, 15, 14, 13, 40, 39, 38, 37, 36]): PAT_LAYOUT[v] = (4, c)\nfor c, v in enumerate([18, 19, 20, 21, 22, 31, 32, 33, 34, 35]): PAT_LAYOUT[v] = (5, c)\nfor r, (u, v) in enumerate([(23, 30), (24, 29), (25, 28), (26, 27)]): PAT_LAYOUT[u] = (6 + r, 4); PAT_LAYOUT[v] = (6 + r, 5)\n\n\ndef _is_prime(n):\n    return n > 1 and all(n % k for k in range(2, int(n ** 0.5) + 1))\n\n\ndef solve(data):\n    nums = list(map(int, data.split()))\n    opp = set(nums[0:3]); mine = sorted(nums[3:6]); rolls = nums[7:7 + nums[6]]\n    for roll in rolls:\n        if not mine:\n            break\n        cur = min(mine)\n        occupied = (opp | set(mine)) - {cur}\n        target = cur + roll\n        if target > 52 or target in occupied:\n            continue\n        if target == 52:\n            mine.remove(cur); continue\n        new = target\n        if _is_prime(target):\n            new = target\n            for s in range(target + 1, target + 7):\n                if s in occupied or s > 52:  # stop immediately before an occupied location\n                    break\n                new = s\n        elif target > 4 and int(target ** 0.5) ** 2 == target:\n            new = target\n            for s in range(target - 1, target - 7, -1):\n                if s in occupied or s < 1:\n                    break\n                new = s\n        else:\n            path = list(range(cur, target + 1))\n            dirs = []\n            for x, y in zip(path, path[1:]):\n                (r1, c1), (r2, c2) = PAT_LAYOUT[x], PAT_LAYOUT[y]\n                dirs.append(\"H\" if r1 == r2 else \"V\")\n            turned = \"HV\" in \"\".join(dirs)\n            if turned:\n                cands = [s for s in path[1:] if s % roll == 0 and s not in occupied]\n                new = max(cands) if cands else cur\n        if new == 52:\n            mine.remove(cur); continue\n        mine.remove(cur); mine.append(new)\n    return \" \".join(map(str, sorted(mine))) if mine else \"GAME OVER\"\n"
 },
 {
  "id": "spot-the-y-2019",
  "title": "Spot the Y",
  "contest": "2019-2020 · Finals #1",
  "difficulty": "Medium",
  "tags": [
   "Grid",
   "Game"
  ],
  "func": "solve",
  "description": "<div class=\"site-io\"><b>On this site</b> you write <code>solve(data)</code> for one test case at a time.<br><b>data</b>: one line: N then the moves.<br><b>return</b>: the sum of the 4 squares in the first Y, or 0.</div><span style=\"white-space: pre-wrap;\"><img height=\"250\" src=\"img/61cca16adbb5a-1640800618.jpg\" style=\"max-width:100%;height:auto;background:#fff\"/>\n<b>PROBLEM:</b> Spot-The-Y is a game played by 2 players on an N x N grid. The grid squares are numbered as above, with 1 is in the upper left corner, and N<span><sup>2</sup></span> is in the lower right corner. Players in turn place a marker (circles for the first player and squares for the second player) in an empty grid space or remove one of their own markers from the grid. The winner is the first player to create a “Y” with his own markers.<br/>\nA “Y” pattern has two markers adjacent horizontally or vertically, and two other markers diagonally connected to one of the adjacent ones. The grids above show the 4 possible orientations of a “Y” pattern.\n<b>INPUT</b>: There will be 10 lines of data with each representing a game of Spot-The-Y. Each line will contain an integer, N, giving the size of the square grid. That will be followed by a series of integers (1 through N<span><sup>2</sup></span> ), giving the moves of the two players in alternating order. If the move directs a player to a grid square that is empty, that player places his marker in that square. If the grid square contains his marker, it is removed. There will not be any input where the grid square is occupied by an opponent’s marker.<br/>\n<b>OUTPUT: </b>For each game, print the sum of the grid square numbers that produced the first ‘’Y” found. If there is no Y found after all of the moves, print 0.\n\n</span>",
  "starter": "def solve(data: str):\n    # data: one line: N then the moves\n    # return: the sum of the 4 squares in the first Y, or 0\n    return \"\"\n",
  "samples": [
   {
    "input": "5 1 14 12 18 3 15 7 8",
    "output": "23"
   },
   {
    "input": "5 1 14 24 20 12 18 3 15 12 20 17 8",
    "output": "55"
   },
   {
    "input": "6 23 1 21 5 23 8 14 36 16 12 27 7",
    "output": "78"
   },
   {
    "input": "5 8 1 25 24 25 11 8 7 22 19 15 8 22 16 21 3",
    "output": "27"
   },
   {
    "input": "6 25 21 13 15 20 10 27 1 14 3 32 28 9 36 14 29 22 1",
    "output": "86"
   }
  ],
  "tests": [
   {
    "input": "6 36 24 29 22 17 11 29 27 17 27 34 17 23 35 29",
    "output": "74"
   },
   {
    "input": "8 3 10 46 12 3 13 37 12 54 19 39 27 39 12",
    "output": "176"
   },
   {
    "input": "8 12 1 19 10 3 17 19 1 5 2 28 19 28 17 20",
    "output": "48"
   },
   {
    "input": "4 3 5 10 11 10 12 6 10 1 14 13 12 4 14 14 7 9 11 8 2 8 11 13 15",
    "output": "0"
   },
   {
    "input": "7 10 31 15 23 18 25 16 45 18 30 46 38 24 25 15 25 32 22 10",
    "output": "117"
   },
   {
    "input": "3 1 2 3 4 5 6 7 8 9 8 7 6 5 4 3 2 1 1 3 5 7 8 6 4 2 5 5",
    "output": "23"
   }
  ],
  "hints": [
   "After every move, check only the player who just moved.",
   "A Y is a centre square, one orthogonal neighbour (the stem), and the two diagonal squares on the opposite side of the centre."
  ],
  "solution": "def solve(data):\n    nums = list(map(int, data.split()))\n    n, moves = nums[0], nums[1:]\n    owner = {}\n    def rc(s): return divmod(s - 1, n)\n    def sq(r, c): return r * n + c + 1 if 0 <= r < n and 0 <= c < n else None\n    def find_y(player):\n        cells = sorted(s for s, p in owner.items() if p == player)\n        for s in cells:\n            r, c = rc(s)\n            for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)):\n                stem = sq(r + dr, c + dc)\n                pr, pc = dc, dr  # perpendicular\n                a1 = sq(r - dr + pr, c - dc + pc)\n                a2 = sq(r - dr - pr, c - dc - pc)\n                if None in (stem, a1, a2):\n                    continue\n                if all(owner.get(x) == player for x in (stem, a1, a2)):\n                    return s + stem + a1 + a2\n        return None\n    for k, m in enumerate(moves):\n        p = k % 2\n        if owner.get(m) == p:\n            del owner[m]\n        else:\n            owner[m] = p\n        y = find_y(p)\n        if y is not None:\n            return y\n    return 0\n"
 },
 {
  "id": "passort-2019",
  "title": "Passort",
  "contest": "2019-2020 · Finals #2",
  "difficulty": "Medium",
  "tags": [
   "Sorting",
   "Simulation"
  ],
  "func": "solve",
  "description": "<div class=\"site-io\"><b>On this site</b> you write <code>solve(data)</code> for one test case at a time.<br><b>data</b>: one line: the string.<br><b>return</b>: the number of swaps.</div><span style=\"white-space: pre-wrap;\"><p>PROBLEM: The Passort algorithm for sorting a string operates as follows:\n</p><p>1. Find the smallest character not in its correct final position. Swap it with the character where it belongs. Use the first occurrence when characters are the same.\n</p><p>2. Find the largest character not in its correct final position. Swap it with the character where it belongs. Use the last occurrence when characters are the same.\n</p><p>3. Repeat steps 1 and 2 until the string is sorted.\n</p><p>Characters are compared based on their ASCII codes: numbers, then upper case letters, and finally lowercase letters.</p><p>\n<img height=\"350\" src=\"img/61cdb7c7db411-1640871879.jpg\" style=\"max-width:100%;height:auto;background:#fff\"/>\n</p><p>INPUT: There will be 10 lines of data. Read each line as a string.</p><p>OUTPUT: Run Passort on each input string after all non-alphanumeric characters have been deleted from the string. Print the number of swaps made during the execution. </p><p></p></span><div class=\"site-notes\"><b>Notes about the data</b><ul><li><b>No verified solution yet.</b> The rules as written did not reproduce most of the official answers (it is unclear which copy of a repeated character moves where), so some expected outputs here may follow a rule the statement does not give.</li></ul></div>",
  "starter": "def solve(data: str):\n    # data: one line: the string\n    # return: the number of swaps\n    return \"\"\n",
  "samples": [
   {
    "input": "ASORTING",
    "output": "6"
   },
   {
    "input": "10 Java Programs",
    "output": "11"
   },
   {
    "input": "CONNECTICUT - CT",
    "output": "9"
   },
   {
    "input": "ASORTINGALGORITHM",
    "output": "11"
   },
   {
    "input": "ACSL All-Star Contest",
    "output": "12"
   }
  ],
  "tests": [
   {
    "input": "0123456789BDFHJLNPRTVXZacegikmoqsuwx",
    "output": "0"
   },
   {
    "input": "ZYXWVUTSRQPONMLKJIHGFEDCBA",
    "output": "13"
   },
   {
    "input": "AP COMPUTER SCIENCE PRINCIPLES is abbreviated AP CSP",
    "output": "36"
   },
   {
    "input": "American Computer Science League uses ACSL",
    "output": "30"
   },
   {
    "input": "IT'S A BEAUTIFUL DAY IN THE NEIGHBORHOOD",
    "output": "27"
   },
   {
    "input": "CONNECTICUT is the CONSTITUTION STATE!",
    "output": "31"
   }
  ],
  "hints": [
   "Ignore everything that is not a letter or digit, and compare against the fully sorted string.",
   "Alternate: smallest character not in its place, then largest character not in its place; swap each into where it belongs."
  ],
  "solution": null,
  "unverified": true
 },
 {
  "id": "syllables-2019",
  "title": "Syllables",
  "contest": "2019-2020 · Finals #3",
  "difficulty": "Medium",
  "tags": [
   "String"
  ],
  "func": "solve",
  "description": "<div class=\"site-io\"><b>On this site</b> you write <code>solve(data)</code> for one test case at a time.<br><b>data</b>: one line: a lowercase word.<br><b>return</b>: the sum of the positions of every <code>|</code> (an integer).</div><p>PROBLEM: Given a word, separate it into syllables following the ACSL rules.\n</p><p>Words consist of vowels (a, e, i, o, and u) and consonants (all other letters). The letter y is always\nconsidered a consonant. There are combo consonants (ch, ck, ph, sh, th, wh, wr) that are treated as a\nsingle consonant and never separated. A word may also have a prefix (co, de, dis, pre, re, un)\nand/or a suf ix (age, ful, ing, less, ment).\n</p><p>A syllable is a unit of pronunciation having one vowel sound, with or without surrounding\nconsonants, forming the whole or a part of a word. For example, there are two syllables in ‘cater’:\nca|ter. There are three syllables in ‘inferno’: in|fer|no.\n</p><p>To separate a word into its syllables, use the following rules. These rules are pretty similar to\nEnglish, but not the same. Follow these rules and these rules only!</p><p>Separate the word into syllables using the following 4 rules:\n</p><p>1. Separate the prefix, if any. For example, “pre|paid” and “re|port”.\n</p><p>2. Separate the suffix, if any. For example, “end|less” and “help|ing”.\n</p><p>3. After removing the prefix and suffix, find any single consonants and split before the\nconsonant. For example, “o|pen” , “pa|per”, and “o|ther”. Note there must be one or more\nvowels both before and after the consonant. Combo-consonants (e.g., the “th”) are\nconsidered as a single consonant.</p><p>\n4. After removing the prefix and suffix, find any double consonants and split in the middle. For\nexample, “hap|pen” , “bas|ket”, “kick|ball”, and “back|wraps”.</p><p>We guarantee that there will be no more than 2 consonants in a row. The words “kickball” and\n“backwraps” are legal because the “th” and the “ck” are combo-consonants, but “string\" is not valid.\n</p><p>INPUT: There will be 10 inputs. Each input is a word, a string of lowercase letters.\n</p><p>OUTPUT: For each input, break the word into syllables by inserting a ‘|’ between syllables. Then\nprint the sum of the location(s) of each ‘|’ starting with position 0 for the first character in the\nstring. For all one-syllable words, the answer should be 0. </p><div class=\"site-notes\"><b>Notes about the data</b><ul><li>The site's answer key also shows the split word (for example <code>4 choi|ce</code>); only the number is judged here.</li></ul></div>",
  "starter": "def solve(data: str):\n    # data: one line: a lowercase word\n    # return: the sum of the positions of every | (an integer)\n    return \"\"\n",
  "samples": [
   {
    "input": "choice",
    "output": "4"
   },
   {
    "input": "rewriting",
    "output": "9"
   },
   {
    "input": "seashell",
    "output": "3"
   },
   {
    "input": "blackberries",
    "output": "14"
   },
   {
    "input": "unimaginable",
    "output": "37"
   }
  ],
  "tests": [
   {
    "input": "antidisestablishment",
    "output": "64"
   },
   {
    "input": "trigonometric",
    "output": "31"
   },
   {
    "input": "dealphabetized",
    "output": "43"
   },
   {
    "input": "disintegration",
    "output": "32"
   },
   {
    "input": "irregardless",
    "output": "17"
   },
   {
    "input": "tablespoonful",
    "output": "22"
   },
   {
    "input": "prelanguage",
    "output": "20"
   },
   {
    "input": "cobushwhacker",
    "output": "20"
   }
  ],
  "hints": [
   "Split off the prefix and suffix first; they are their own syllables.",
   "Treat ch, ck, ph, sh, th, wh, wr as one consonant. Between two vowels: one consonant → split before it; two consonants → split between them.",
   "Positions are counted in the final string that includes the | characters."
  ],
  "solution": "COMBOS = (\"ch\", \"ck\", \"ph\", \"sh\", \"th\", \"wh\", \"wr\")\n\n\ndef solve(data):\n    w = data.strip()\n    prefix = next((p for p in (\"dis\", \"pre\", \"co\", \"de\", \"re\", \"un\") if w.startswith(p)), \"\")\n    rest = w[len(prefix):]\n    suffix = next((s for s in (\"less\", \"ment\", \"age\", \"ful\", \"ing\") if rest.endswith(s) and len(rest) > len(s)), \"\")\n    core = rest[:len(rest) - len(suffix)] if suffix else rest\n    toks, i = [], 0\n    while i < len(core):\n        if core[i:i + 2] in COMBOS:\n            toks.append(core[i:i + 2]); i += 2\n        else:\n            toks.append(core[i]); i += 1\n    isv = [t in \"aeiou\" for t in toks]\n    cuts = set()\n    vpos = [k for k, v in enumerate(isv) if v]\n    for a, b in zip(vpos, vpos[1:]):\n        gap = b - a - 1\n        if gap == 1:\n            cuts.add(a + 1)\n        elif gap == 2:\n            cuts.add(a + 2)\n    parts, cur = [], \"\"\n    for k, t in enumerate(toks):\n        if k in cuts:\n            parts.append(cur); cur = \"\"\n        cur += t\n    parts.append(cur)\n    pieces = ([prefix] if prefix else []) + [p for p in parts if p] + ([suffix] if suffix else [])\n    word = \"|\".join(pieces)\n    return sum(i for i, ch in enumerate(word) if ch == \"|\")\n"
 },
 {
  "id": "family-tree-2019",
  "title": "Family Tree",
  "contest": "2019-2020 · Finals #4",
  "difficulty": "Hard",
  "tags": [
   "Graph",
   "Trees"
  ],
  "func": "solve",
  "description": "<div class=\"site-io\"><b>On this site</b> you write <code>solve(data)</code> for one test case at a time.<br><b>data</b>: the whole data set as in the official input: the number of parent-child lines, those lines, the number of queries, then the query lines.<br><b>return</b>: one relationship per query (a list, or a string with one per line).</div><p>PROBLEM: Given a set of parent-child relationships, report how two individuals are related. Consider the\nfollowing set of parent-child relationships:</p><p><img src=\"img/60967ac0df2e4-1620474560.JPG\" style=\"max-width:100%;height:auto;background:#fff\"/></p><p>Sam is married to Faith; they have 4 children: Len, Moe, Ken, and Stan. Moe is married to Ella, and they have 3\nchildren: Lisa, Dick, and Mike. Lisa is married to Rich and has one child, Max. Stan has two children: Mia and\nJoe. Mia has one child: Carl, and there is no spouse given for Mia or for Stan.</p><p>\nBecause we are not giving the gender of any person, we will use pibling rather than aunts and uncles, and\nnibling rather than nieces and nephews. Also, there is no distinction between “in-laws”. For example, Ella, the\nspouse of Moe, has the exact same parents, siblings, etc. as Moe has.</p><p>Here are examples of the relationship of two people in the example above:\n</p><p>Sam is Moe’s parent\n</p><p>Faith is Mike’s grandparent\n</p><p>Lisa is Sam’s grandchild\n</p><p>Dick and Mia are cousins\n</p><p>Rich and Joe are cousins\n</p><p>Dick is Max’s nibbling</p><p>Carl and Max are second cousins\n</p><p>Sam is Carl’s great-grandparent </p><p>We guarantee that the input data will be a valid family tree with at most 10 generations. All siblings have the\nsame parents, and a parent will have no more than 5 children. A person has at most 2 parents, and siblings\ncannot marry each other.</p><p>The relationships that will be tested are as follows:\n</p><p>● spouse\n</p><p>● parent, grandparent, great-grandparent - direct lineage\n</p><p>● child, grandchild, great-grandchild - direct lineage\n</p><p>● sibling - individuals with the same parents\n</p><p>● cousin - individuals whose parents are siblings\n</p><p>● second cousin - individuals whose parents are cousins\n</p><p>● pibling- Tom is a pibling of Bob, if Tom is a sibling of one of Bob’s parents\n</p><p>● grandpibling - Ann is a grandpibling of Bob, if Ann is a sibling of one of Bob’s grandparents\n</p><p>● nibling - Fran is a nibling of Betty, if one of Fran’s parents is a sibling of Betty\n</p><p>● grandnibling - Ned is a grandnibling of Joy, if one of Ned’s grandparents is a sibling of Joy</p><p>INPUT: A set of family trees with relationships to report about each tree. For each data set, there will be a\nnumber representing how many parent-child relationships to read in followed by the family tree data which is a\nset of parent-child relationships, one relationship per line. This will be followed by a number representing the\nnumber of outputs requested. For each output requested, the relationships data will be a pair of names in the\nfamily tree, one relationship per line.</p><p>OUTPUT: For each relationship line, report the relationship of the second person to the first. There will be 10\nrelationships to report. We guarantee that the relationship will be one of the above.\nOutput is being scored by a computer, so you must print the relationships exactly as they appear above: all\nlowercase letters, spelled as above, a single space between the words in second cousin, a dash (with no spaces)\nin great-grandparent, and great-grandchild.\nThe Sample Data below shows 3 family trees. The first one is a tree with 5 people. The 2nd and 3rd are the tree\nabove, with the relationships expressed differently. </p><div class=\"site-notes\"><b>Notes about the data</b><ul><li>Only one small official example exists for this problem, so passing it does not prove a full solution.</li></ul></div>",
  "starter": "def solve(data: str):\n    # data: the whole data set as in the official input: the number of parent-child lines, those lines, the number of queries, then the query lines\n    # return: one relationship per query (a list, or a string with one per line)\n    return \"\"\n",
  "samples": [
   {
    "input": "4\nMoe Lisa\nMoe Dick\nMoe Mike\nElla Mike\n2\nMoe Ella\nMike Ella",
    "output": "spouse\nparent"
   }
  ],
  "tests": [],
  "hints": [
   "Build a parent map; a spouse is the other parent of a shared child and shares that person's relatives.",
   "Check relationships from closest to farthest: spouse, parent…, child…, sibling, cousin, second cousin, pibling, grandpibling, nibling, grandnibling."
  ],
  "solution": "def solve(data):\n    lines = [l.strip() for l in data.strip().splitlines() if l.strip()]\n    out = []\n    i = 0\n    while i < len(lines):\n        n = int(lines[i]); i += 1\n        parents = {}\n        for _ in range(n):\n            p, c = lines[i].split(); i += 1\n            parents.setdefault(c, set()).add(p)\n        q = int(lines[i]); i += 1\n        people = set(parents) | {p for ps in parents.values() for p in ps}\n        spouse = {}\n        kids = {}\n        for c, ps in parents.items():\n            for p in ps:\n                kids.setdefault(p, set()).add(c)\n        for c, ps in parents.items():\n            ps = sorted(ps)\n            if len(ps) == 2:\n                spouse[ps[0]] = ps[1]; spouse[ps[1]] = ps[0]\n        def par(x):\n            s = set(parents.get(x, set()))\n            if not s and x in spouse:\n                s = set(parents.get(spouse[x], set()))\n            return s\n        def eff(x):  # in-laws share the spouse's relatives\n            return {x, spouse[x]} if x in spouse else {x}\n        def ancestors(x, k):\n            cur = {x}\n            for _ in range(k):\n                cur = {p for y in cur for p in par(y)}\n            return cur\n        def siblings(x):\n            ps = par(x)\n            return {y for y in people if y != x and par(y) and par(y) == ps and ps} - eff(x)\n        for _ in range(q):\n            a, b = lines[i].split(); i += 1\n            rel = \"unknown\"\n            A, B = eff(a), eff(b)\n            if spouse.get(a) == b:\n                rel = \"spouse\"\n            else:\n                for k, name in ((1, \"parent\"), (2, \"grandparent\"), (3, \"great-grandparent\")):\n                    if any(bb in ancestors(aa, k) for aa in A for bb in B):\n                        rel = name; break\n                else:\n                    for k, name in ((1, \"child\"), (2, \"grandchild\"), (3, \"great-grandchild\")):\n                        if any(aa in ancestors(bb, k) for aa in A for bb in B):\n                            rel = name; break\n                    else:\n                        def sib(x, y): return any(yy in siblings(xx) for xx in eff(x) for yy in eff(y))\n                        pa = {p for aa in A for p in par(aa)}; pb = {p for bb in B for p in par(bb)}\n                        ga = {g for p in pa for g in par(p)}; gb = {g for p in pb for g in par(p)}\n                        if sib(a, b): rel = \"sibling\"\n                        elif any(sib(x, y) for x in pa for y in pb): rel = \"cousin\"\n                        elif any(sib(x, y) for x in ga for y in gb): rel = \"second cousin\"\n                        elif any(sib(b, x) for x in pa): rel = \"pibling\"\n                        elif any(sib(b, x) for x in ga): rel = \"grandpibling\"\n                        elif any(sib(a, x) for x in pb): rel = \"nibling\"\n                        elif any(sib(a, x) for x in gb): rel = \"grandnibling\"\n            out.append(rel)\n    return \"\\n\".join(out)\n"
 },
 {
  "id": "digit-reassembly-2018",
  "title": "Digit Reassembly",
  "contest": "2018-2019 · Contest #1",
  "difficulty": "Easy",
  "tags": [
   "String",
   "Math"
  ],
  "func": "solve",
  "description": "<div class=\"site-io\"><b>On this site</b> you write <code>solve(data)</code> for one test case at a time.<br><b>data</b>: 5 lines, one number per line (line k answers question k).<br><b>return</b>: the 5 answers (a list, or one per line).</div><span style=\"white-space: pre-wrap;\"><b>PROBLEM:</b> Given a number less than 10<span><sup>50</sup></span>, answer various questions about the number.<br/><b>INPUT:</b>There will 5 lines of input. Each will contain a positive integer less than 10<span><sup>50</sup></span>.<br/><b>OUTPUT:</b> For each line of input, answer the corresponding question below:<br/>1. For Input Line #1, how many digits are in the number?<br/>2. For Input Line #2, what is the sum of all of the digits in the number?<br/>3. For Input Line #3, what is the sum of the digits at the odd locations (the leftmost digit is Location #1)?<br/>4. For Input Line #4, how many times does the digit 4 appear?<br/>5. For Input Line #5, what is the middle digit? (If the length of the number, N, is even,\nfind the N/2 number (again, the leftmost digit is the 1st one).</span>",
  "starter": "def solve(data: str):\n    # data: 5 lines, one number per line (line k answers question k)\n    # return: the 5 answers (a list, or one per line)\n    return \"\"\n",
  "samples": [
   {
    "input": "1325678945\n987654\n456160\n143295823976154\n123456",
    "output": "10\n39\n16\n2\n3"
   }
  ],
  "tests": [
   {
    "input": "25370912518369327\n375210958761094\n314159267349087623\n27698136580957210\n3489761230987236580394815",
    "output": "17\n67\n34\n0\n7"
   }
  ],
  "hints": [
   "Keep each number as a string — it can have up to 50 digits.",
   "Odd locations are indexes 0, 2, 4, … ; for an even length N the middle digit is the (N/2)-th."
  ],
  "solution": "def solve(data):\n    ls = [l.strip() for l in data.strip().splitlines()]\n    a = ls[0]; b = ls[1]; c = ls[2]; d = ls[3]; e = ls[4]\n    return \"\\n\".join(map(str, [\n        len(a),\n        sum(map(int, b)),\n        sum(int(x) for x in c[0::2]),\n        d.count(\"4\"),\n        e[(len(e) - 1) // 2],\n    ]))\n"
 },
 {
  "id": "diff-2018",
  "title": "Diff",
  "contest": "2018-2019 · Contest #2",
  "difficulty": "Medium",
  "tags": [
   "String"
  ],
  "func": "solve",
  "description": "<div class=\"site-io\"><b>On this site</b> you write <code>solve(data)</code> for one test case at a time.<br><b>data</b>: one line: strings A and B separated by a space.<br><b>return</b>: the letters common to all 4 common strings in alphabetical order, or <code>NONE</code>.</div><p>PROBLEM: A useful computer utility is to report the differences between two files. In this program,\nyou will compare two strings to find common substrings.\n</p><p>The following algorithm will be used: Consider each character in turn in the first string. If it appears in\nthe second string, add it to a resulting common string and delete all characters in the second string up to\nand including that character.\n</p><p>For example, the common string from abcddef to vdfaddwf is addf. The common string from\nvdfaddwf to abcddef is df.\n</p><p>INPUT: 5 lines of data. Each line will contain two strings, A and B. The strings will contain letters only\nand the strings will be separated by a single blank. Each string will have fewer than 64 characters.\n</p><p>OUTPUT: For each line, find the common string from A to B and from B to A going from left to right.\nThen repeat the process going from right to left. This will produce 4 common strings. Print in\nalphabetical order all of the different letters that are contained in all 4 common strings. If there are none\nthat are common to all 4 strings, print “NONE”. </p>",
  "starter": "def solve(data: str):\n    # data: one line: strings A and B separated by a space\n    # return: the letters common to all 4 common strings in alphabetical order, or NONE\n    return \"\"\n",
  "samples": [
   {
    "input": "abcddef vdfaddwf",
    "output": "df"
   },
   {
    "input": "friends afraid",
    "output": "dfir"
   },
   {
    "input": "delicious indiginous",
    "output": "iosu"
   },
   {
    "input": "shalom saaalaaam",
    "output": "ams"
   },
   {
    "input": "happy shipshape",
    "output": "hp"
   }
  ],
  "tests": [
   {
    "input": "seashells seashore",
    "output": "es"
   },
   {
    "input": "newjersey jerseyshore",
    "output": "er"
   },
   {
    "input": "javaprogramming programinjava",
    "output": "NONE"
   },
   {
    "input": "hurricanesandy hurrytosandbeaches",
    "output": "h"
   },
   {
    "input": "antidisestablishmentarianism antitotalitarianism",
    "output": "aimnst"
   }
  ],
  "hints": [
   "Write common(x, y) once; the right-to-left versions are common(x[::-1], y[::-1]).",
   "Intersect the sets of letters of the 4 results."
  ],
  "solution": "def solve(data):\n    a, b = data.split()\n    def common(x, y):\n        y = list(y); res = \"\"\n        for ch in x:\n            if ch in y:\n                k = y.index(ch); res += ch; del y[:k + 1]\n        return res\n    strs = [common(a, b), common(b, a), common(a[::-1], b[::-1]), common(b[::-1], a[::-1])]\n    letters = set(strs[0])\n    for s in strs[1:]:\n        letters &= set(s)\n    return \"\".join(sorted(letters)) or \"NONE\"\n"
 },
 {
  "id": "stretch-2018",
  "title": "Stretch",
  "contest": "2018-2019 · Contest #3",
  "difficulty": "Hard",
  "tags": [
   "Grid",
   "Simulation"
  ],
  "func": "solve",
  "description": "<div class=\"site-io\"><b>On this site</b> you write <code>solve(data)</code> for one test case at a time.<br><b>data</b>: one line: r c s n and then n blocked cells.<br><b>return</b>: the sequence of pieces used, e.g. <code>ABAB</code>.</div><span style=\"white-space: pre-wrap;\"><b>PROBLEM:</b> Given a rectangular grid and the 3 types of pieces shown below, the object of Stretch is to place pieces in the grid so that they form a connected path from the left side to the right side.<br/><img src=\"img/63a1ee32095d6-1671556658.JPG\" style=\"max-width:100%;height:auto;background:#fff\"/><br/>● A piece cannot be rotated or flipped.<br/>● A piece can only connect to the last piece that was placed and one column to the right of that\npiece.<br/>● A piece can connect only at a tile with a circle and the tiles with the circles are the only tiles that\nare allowed to touch.<br/>● All tiles of the connecting piece must be to the right of all previously placed pieces.<br/>● A piece cannot be placed in the grid such that it would cover any part of another piece, cover a blocked cell, or extend beyond the grid.<br/>● The one and only tile allowed to touch the starting side is a circle tile.<br/>● The one and only tile allowed to touch the opposite side is a circle tile.<br/>● Pieces are placed in alphabetical order. If a piece does not fit, skip it and use the next piece that fits. When Piece C is either used or skipped, then begin again with Piece A.<br/>● Grid cells are numbered consecutively starting with 1 in the upper left corner as shown.<br/>● We guarantee that if a piece can be placed, then that will be the only location it can be placed.<br/><b>EXAMPLE:</b> The following example is a 6 x 10 grid with a starting cell of 11. There are blocked cells at cells 23 and 37. Piece A is placed at 11. Piece B can only be placed at 14. The next piece must connect at 26. Piece C cannot be placed at 26 because there is a blocked cell at 37. Therefore, Piece C is skipped. Piece A is placed at Location 26. The next piece must connect at 29. Piece B is placed at 29 and touches the right side at 40. Therefore, the path is ABAB.<br/><img src=\"img/63a1f2e2b3a3c-1671557858.JPG\" style=\"max-width:100%;height:auto;background:#fff\"/><br/><b>INPUT:</b>There will be 5 lines of data. Each line will contain the numbers: r , c , s, n , followed by n numbers. r indicates the number of rows in the grid. c indicates the number of columns in the grid. s indicates the starting cell number for the first piece. n indicates the number of blocked cells, and the next n numbers are the cells that are designated as blocked.<br/><b>OUTPUT:</b> Form a path from the starting cell on the left side of the grid to a single cell on the opposite edge of the grid using the algorithm above. Print the sequence of pieces that were used to form the path.\n</span><div class=\"site-notes\"><b>Notes about the data</b><ul><li>Two official inputs (<code>11 1 1 42</code> and <code>8 17 1 21</code>) are missing their first number and were left out.</li></ul></div>",
  "starter": "def solve(data: str):\n    # data: one line: r c s n and then n blocked cells\n    # return: the sequence of pieces used, e.g. ABAB\n    return \"\"\n",
  "samples": [
   {
    "input": "6 10 11 1 37",
    "output": "ABAB"
   },
   {
    "input": "4 9 1 1 16",
    "output": "ABBB"
   },
   {
    "input": "4 10 1 0",
    "output": "ABCA"
   },
   {
    "input": "7 12 25 2 40 55",
    "output": "ACBAB"
   },
   {
    "input": "5 10 1 1 14",
    "output": "ACAB"
   }
  ],
  "tests": [
   {
    "input": "6 9 10 2 22 34",
    "output": "ACBB"
   },
   {
    "input": "5 15 16 4 35 38 41 44",
    "output": "AAAAA"
   },
   {
    "input": "6 10 21 0",
    "output": "ABCA"
   }
  ],
  "hints": [
   "Describe each piece as cells relative to its entry circle, plus the position of its exit circle.",
   "Try A, B, C in order, cycling; the next piece's entry is the cell to the right of the previous exit circle.",
   "Stop when an exit circle reaches the last column."
  ],
  "solution": "STRETCH3 = {  # cells (dr, dc) relative to the entry circle, and the exit circle\n    \"A\": ([(0, 0), (0, 1), (0, 2)], (0, 2)),\n    \"B\": ([(0, 0), (1, 0), (1, 1)], (1, 1)),\n    \"C\": ([(0, 0), (0, 1), (1, 1), (2, 1)], (2, 1)),\n}\n\n\ndef solve(data):\n    nums = list(map(int, data.split()))\n    r, c, s, n = nums[:4]\n    blocked = set(nums[4:4 + n])\n    used = set()\n    def cell(rr, cc): return rr * c + cc + 1\n    sr, sc = divmod(s - 1, c)\n    path = \"\"\n    order = \"ABC\"\n    k = 0\n    entry = (sr, sc)\n    last_col = -1\n    tries = 0\n    while tries < 3:\n        p = order[k % 3]; k += 1\n        cells, ex = STRETCH3[p]\n        er, ec = entry\n        abs_cells = [(er + dr, ec + dc) for dr, dc in cells]\n        ok = all(0 <= rr < r and 0 <= cc < c and cell(rr, cc) not in blocked and (rr, cc) not in used and cc > last_col\n                 for rr, cc in abs_cells)\n        if ok:\n            # only the exit circle may touch the right side\n            if any(cc == c - 1 for rr, cc in abs_cells) and not (abs_cells[cells.index(ex)][1] == c - 1 and sum(1 for rr, cc in abs_cells if cc == c - 1) == 1):\n                ok = False\n        if ok:\n            path += p; tries = 0\n            used |= set(abs_cells)\n            last_col = max(cc for rr, cc in abs_cells)\n            xr, xc = er + ex[0], ec + ex[1]\n            if xc == c - 1:\n                return path\n            entry = (xr, xc + 1)\n        else:\n            tries += 1\n    return path\n"
 },
 {
  "id": "prefix-evaluation-2018",
  "title": "Prefix Evaluation",
  "contest": "2018-2019 · Contest #4",
  "difficulty": "Easy",
  "tags": [
   "Recursion",
   "Expressions"
  ],
  "func": "solve",
  "description": "<div class=\"site-io\"><b>On this site</b> you write <code>solve(data)</code> for one test case at a time.<br><b>data</b>: one line: a prefix expression with tokens separated by spaces.<br><b>return</b>: its value (an integer).</div><span style=\"white-space: pre-wrap;\"><b>PROBLEM:</b> Evaluate a prefix expression. The operands in the expression are single digit whole numbers. The operators are binary addition (+), subtraction (-), and multiplication (*), and a trinary operator “switcher” (@). The @ operator of a, b, and c returns b when a is positive; otherwise, it returns c.<br/><b>Example 1:</b> * + 4 5 - 3 1 simplifies to * 9 2, which has a value of 18.<br/><b>Example 2:</b> @ - 8 9 7 + 4 2 simplifies to @ -1 7 6, which has a value of 6.<br/><b>INPUT:</b> Five lines of data. Each line is a string, &lt;= 128 characters. The string is a valid prefix expression with single digit whole number operands, and uses the operators +, -, * and @. All operands and operators are separated by at least one space.<br/><b>OUTPUT:</b> Evaluate each prefix expression and print the answer.</span>",
  "starter": "def solve(data: str):\n    # data: one line: a prefix expression with tokens separated by spaces\n    # return: its value (an integer)\n    return \"\"\n",
  "samples": [
   {
    "input": "* + 4 5 - 3 1",
    "output": "18"
   },
   {
    "input": "@ - 8 9 7 + 4 2",
    "output": "6"
   },
   {
    "input": "@ - 3 5 - * 2 4 1 0",
    "output": "0"
   },
   {
    "input": "* 4 @ - 5 7 * 3 2 + 1 9",
    "output": "40"
   },
   {
    "input": "* + @ 4 6 9 @ - 3 8 1 7 2",
    "output": "26"
   }
  ],
  "tests": [
   {
    "input": "- + * 4 3 - 7 * 3 1 * 2 8",
    "output": "0"
   },
   {
    "input": "- @ 7 3 2 @ 2 5 1",
    "output": "-2"
   },
   {
    "input": "@ - 4 9 * 6 3 + 7 5",
    "output": "12"
   },
   {
    "input": "- * @ - 3 7 2 8 @ - 5 1 + 3 4 + 8 9 6",
    "output": "50"
   },
   {
    "input": "@ * - 3 5 - 4 8 + 7 * 3 4 + 2 * 6 5",
    "output": "19"
   }
  ],
  "hints": [
   "A recursive function that reads the next token and evaluates its operands is the simplest approach.",
   "@ takes three operands: return the second if the first is positive, otherwise the third."
  ],
  "solution": "def solve(data):\n    toks = data.split()\n    pos = 0\n    def ev():\n        nonlocal pos\n        t = toks[pos]; pos += 1\n        if t == \"+\": return ev() + ev()\n        if t == \"-\": a = ev(); return a - ev()\n        if t == \"*\": return ev() * ev()\n        if t == \"@\":\n            a = ev(); b = ev(); c = ev()\n            return b if a > 0 else c\n        return int(t)\n    return ev()\n"
 },
 {
  "id": "patience-2018",
  "title": "Patience",
  "contest": "2018-2019 · Finals #1",
  "difficulty": "Medium",
  "tags": [
   "Simulation",
   "Cards"
  ],
  "func": "solve",
  "description": "<div class=\"site-io\"><b>On this site</b> you write <code>solve(data)</code> for one test case at a time.<br><b>data</b>: one line: the cards to play, separated by spaces.<br><b>return</b>: the smallest sum among the largest piles.</div><p>The game of Patience is played with a standard deck of 52 cards and up to 52 piles of cards arranged in a row.</p><p>The card values (low to high) are represented as <b>A </b>(ace), <b>2, 3, 4, 5, 6, 7, 8, 9, T</b> (10), <b>J </b>(jack), <b>Q</b> (queen), and <b>K </b>(king) and the suits are represented as <b>D </b>(diamonds), <b>C </b>(clubs), <b>H </b>(hearts), and <b>S </b>(spades). For example: <b>4H </b>is the four of hearts; <b>AC </b>is the Ace of clubs.</p><p>The cards are played one at a time as follows: The card being played is placed on top of the leftmost pile whose top card is larger than the card being played with the following exceptions:</p><p>1. Consecutive cards in the same pile may not be of the same suit.</p><p>2. A king can be placed on an ace.</p><p>If there are no such existing piles, a new pile is started to the right of the existing piles.</p><p>Here's how the game is played with the following 8 cards: 4H AC 8H 5D 6S 3D 4C 2D</p><p><img src=\"img/607b19902fa0b-1618680208.JPG\" style=\"max-width:100%;height:auto;background:#fff\"/></p><p>Here is what the piles look like after the cards have been played:</p><p><img src=\"img/607b19a3544c9-1618680227.JPG\" style=\"max-width:100%;height:auto;background:#fff\"/></p><div><b>INPUT</b>: There will be 10 lines of data. Each line will contain the cards to process in a game of Patience.\nEach card is represented by a 2-character string in value-suit order. The strings will be separated by one or\nmore spaces.</div><div><br/></div><div><b>OUTPUT</b>: Find the pile with the most cards in it. Sum the values of the cards in that pile and print that\nsum. The value of the cards is 1 (ace), 2, 3, …, 10 , 11 (jack), 12 (queen), and 13 (king). If more than one\npile ties for the most cards, then print the smallest sum. We guarantee a unique smallest sum. </div>",
  "starter": "def solve(data: str):\n    # data: one line: the cards to play, separated by spaces\n    # return: the smallest sum among the largest piles\n    return \"\"\n",
  "samples": [
   {
    "input": "4H AC 8H 5D 6S 3D 4C 2D",
    "output": "19"
   },
   {
    "input": "2C 3D AH 3H AC 4H 3C 2S AS AD 2H 4C 3S 2D",
    "output": "6"
   },
   {
    "input": "6S 7H 8C 4C 5S 6D 3D 4D 5H 2C 3H 4S AC",
    "output": "20"
   },
   {
    "input": "9C 8S 7D 6H 8D 6C 4S 7C 5H 3S",
    "output": "34"
   },
   {
    "input": "AD TH 5C 7S KH JC QS AS 8C 3H 2C 6S 3S 4H AC 2D",
    "output": "20"
   }
  ],
  "tests": [
   {
    "input": "QD TH JS QC AH AC AS AD QH KC KS KD",
    "output": "36"
   },
   {
    "input": "AS 3S 5S 7S 9S JS KS 2C 4C 6C 8C TC QC",
    "output": "5"
   },
   {
    "input": "KD JD 9D 7D 5D 3D AD QH TH 8H 6H 4H 2H JC 9C 7S 5S 3H AH KS",
    "output": "49"
   },
   {
    "input": "KS QD JH TS 9H 8C 7S 6H 5C 4S 3H",
    "output": "88"
   },
   {
    "input": "4H 7D TC KH JH 8C 3H 2D TS QS AS 9C KS AD KC AH KD QH TD AC QC",
    "output": "57"
   },
   {
    "input": "AC KD QS JH TD 9S 8C 7H 6C 5H 4D 3S 2H AD KH QD JS TC 9H 8D 7C 6S 5D",
    "output": "173"
   },
   {
    "input": "AC 2C 3C 4C 5C 6C 7C 8C 9C TC JC QC KC AS 2S 3S 4S 5S 6S 7S 8S 9S TS",
    "output": "3"
   },
   {
    "input": "AH TS TC TD JS QC JH QD JC QH QS JD 9C 8S 7H 6D AC TH AS AD KH KS",
    "output": "54"
   }
  ],
  "hints": [
   "Scan piles from left to right; a card goes on the first pile whose top card is higher and of a different suit.",
   "A king may also go on an ace (still of a different suit). If no pile fits, start a new pile on the right."
  ],
  "solution": "CARD_VAL = {\"A\": 1, \"T\": 10, \"J\": 11, \"Q\": 12, \"K\": 13, **{str(i): i for i in range(2, 10)}}\n\n\ndef solve(data):\n    piles = []\n    for card in data.split():\n        v, s = CARD_VAL[card[0]], card[1]\n        for pile in piles:\n            tv, ts = pile[-1]\n            if ts == s:\n                continue\n            if tv > v or (v == 13 and tv == 1):\n                pile.append((v, s)); break\n        else:\n            piles.append([(v, s)])\n    most = max(len(p) for p in piles)\n    return min(sum(v for v, s in p) for p in piles if len(p) == most)\n"
 },
 {
  "id": "stretch-finals-2018",
  "title": "Stretch (Finals)",
  "contest": "2018-2019 · Finals #2",
  "difficulty": "Hard",
  "tags": [
   "Grid",
   "Simulation"
  ],
  "func": "solve",
  "description": "<div class=\"site-io\"><b>On this site</b> you write <code>solve(data)</code> for one test case at a time.<br><b>data</b>: one line: r c s n and then n blocked cells.<br><b>return</b>: the sequence of pieces used.</div><span style=\"white-space: pre-wrap;\">Given a rectangular grid and the 5 types of pieces shown below, the object of Stretch is to place pieces in the grid so that they form a connected path across the grid. If the initial piece is in the top row, the path goes to the bottom row. If the initial piece is in the bottom row, the path goes to the top row. \n<img height=\"150\" src=\"img/61d470adc9dde-1641312429.jpg\" style=\"max-width:100%;height:auto;background:#fff\"/>\n● A piece cannot be rotated or flipped.\n● A piece can only connect to the last piece placed.\n● Pieces connect only at circle tiles and the tiles with the circles are the only tiles that are allowed to touch.\n● A piece cannot be placed in the grid such that it would cover any part of another piece, cover a blocked cell, or extend beyond the grid.\n● The one and only one tile allowed to touch the top or bottom boundary side is a circle tile. No tile can touch the left or right boundary side.\n● Pieces are placed in alphabetical order. If a piece does not fit, skip it and use the next piece that fits. When Piece E is either used or skipped, then begin again with Piece A.\n● Grid cells are numbered consecutively starting with 1 in the upper left corner and continue from left to right and from top to bottom.\n● We guarantee that if a piece can be placed using the rules above, it will be the only piece that will fit\n\n<img height=\"250\" src=\"img/61d4703121251-1641312305.jpg\" style=\"max-width:100%;height:auto;background:#fff\"/>\n\nEXAMPLE: The example above is a 6 x 10 grid with a starting cell of 4. There are blocked cells at cells 16, 23 and 34. Piece A can not be placed at location 4. Piece B is placed at location 4. Piece C can only be added at location 25. Piece D can only be added at location 37 and it touches the opposite side and ends the path. The path is BCD.\n\nINPUT: There will be 10 lines of data. Each line will contain the numbers r , c , s, n , followed by n numbers. r indicates the number of rows in the grid. c indicates the number of columns in the grid. s indicates the starting cell number for the first piece. n indicates the number of blocked cells. The next n numbers are the cells that are designated as blocked. Numbers are separated by one or more spaces.\n\nOUTPUT: Form a path from the starting cell to the opposite edge of the grid using the algorithm above. Print the sequence of pieces that were used to form the path in the order that they were placed in the grid. We guarantee there will always be a unique path.</span><div class=\"site-notes\"><b>Notes about the data</b><ul><li>Two official cases (<code>12 12 143 …</code> and <code>12 12 139 …</code>) could not be reproduced from the written rules and were left out.</li></ul></div>",
  "starter": "def solve(data: str):\n    # data: one line: r c s n and then n blocked cells\n    # return: the sequence of pieces used\n    return \"\"\n",
  "samples": [
   {
    "input": "6 10 4 3 16 23 34",
    "output": "BCD"
   },
   {
    "input": "12 12 6 5 31 56 104 29 91",
    "output": "BCDEB"
   },
   {
    "input": "12 12 138 6 26 28 62 89 102 99",
    "output": "BCDBC"
   },
   {
    "input": "9 8 2 4 18 19 30 36",
    "output": "CDEB"
   },
   {
    "input": "8 9 2 5 23 40 50 60 29",
    "output": "BCDB"
   }
  ],
  "tests": [
   {
    "input": "12 12 2 10 38 41 78 107 115 116 76 88 92 94",
    "output": "BCDEAB"
   },
   {
    "input": "12 12 10 13 20 35 46 43 6 57 66 53 69 117 91 101 116",
    "output": "BABCDAB"
   },
   {
    "input": "12 12 6 10 42 29 45 66 93 90 65 104 100 113",
    "output": "BCDABCD"
   },
   {
    "input": "12 12 138 5 102 88 98 39 40",
    "output": "BCDBAB"
   },
   {
    "input": "12 12 135 7 100 62 64 78 89 41 26",
    "output": "BCABCAB"
   },
   {
    "input": "12 12 142 10 117 107 81 91 66 28 69 29 50 52",
    "output": "BCDEAB"
   }
  ],
  "hints": [
   "Describe each piece as its cells plus its two circle cells.",
   "Try the pieces A–E in order, cycling; a piece must connect circle-to-circle with the previous one and touch it nowhere else.",
   "Pieces never lead back toward the starting side; stop when a circle reaches the far side."
  ],
  "solution": "STRETCH5 = {\n    \"A\": ([(0, 0), (0, 1), (0, 2)], [(0, 0), (0, 2)]),\n    \"B\": ([(0, 0), (1, 0), (2, 0)], [(0, 0), (2, 0)]),\n    \"C\": ([(0, 0), (1, 0), (1, 1)], [(0, 0), (1, 1)]),\n    \"D\": ([(0, 0), (0, 1), (1, 1), (2, 1)], [(0, 0), (2, 1)]),\n    \"E\": ([(0, 0), (0, 1), (1, 1), (1, 2)], [(0, 0), (1, 2)]),\n}\n\n\ndef solve(data):\n    nums = list(map(int, data.split()))\n    r, c, s, n = nums[:4]\n    blocked = set(nums[4:4 + n])\n    sr, sc = divmod(s - 1, c)\n    down = sr == 0\n    used = set()\n    path = \"\"\n    def free(rr, cc):\n        return 0 <= rr < r and 1 <= cc < c - 1 and (rr * c + cc + 1) not in blocked and (rr, cc) not in used\n    # connection point: the first piece covers the start cell with a circle; later pieces put a circle\n    # orthogonally adjacent to the previous exit circle.\n    prev_exit = None\n    k = 0\n    fails = 0\n    while fails < 5:\n        p = \"ABCDE\"[k % 5]; k += 1\n        cells, circles = STRETCH5[p]\n        placed = None\n        for ci in circles:\n            for anchor in ([(sr, sc)] if prev_exit is None else\n                           [(prev_exit[0] + d0, prev_exit[1] + d1) for d0, d1 in ((1, 0), (-1, 0), (0, 1), (0, -1))]):\n                base = (anchor[0] - ci[0], anchor[1] - ci[1])\n                abs_cells = [(base[0] + a, base[1] + b) for a, b in cells]\n                if not all(free(x, y) for x, y in abs_cells):\n                    continue\n                other = [(base[0] + a, base[1] + b) for a, b in circles if (a, b) != ci][0]\n                if (other[0] < anchor[0]) if down else (other[0] > anchor[0]):\n                    continue          # a piece never leads the path back toward the starting side\n                # pieces may touch the previous piece only at the connecting circles\n                if prev_exit is not None:\n                    touching = [(x, y) for x, y in abs_cells for (u, v) in used\n                                if abs(x - u) + abs(y - v) == 1]\n                    if any(t != anchor for t in touching):\n                        continue\n                    for (x, y) in abs_cells:\n                        for (u, v) in used:\n                            if abs(x - u) + abs(y - v) == 1 and not ((x, y) == anchor and (u, v) == prev_exit):\n                                break\n                        else:\n                            continue\n                        break\n                    else:\n                        pass\n                    bad = any(abs(x - u) + abs(y - v) == 1 and not ((x, y) == anchor and (u, v) == prev_exit)\n                              for x, y in abs_cells for u, v in used)\n                    if bad:\n                        continue\n                edge_row = r - 1 if down else 0\n                start_row = 0 if down else r - 1\n                if prev_exit is not None and any(x == start_row for x, y in abs_cells):\n                    continue\n                if prev_exit is None:\n                    if sum(1 for x, y in abs_cells if x == start_row) != 1:\n                        continue\n                edge_cells = [(x, y) for x, y in abs_cells if x == edge_row]\n                if edge_cells and edge_cells != [other]:\n                    continue\n                placed = (abs_cells, other)\n                break\n            if placed:\n                break\n        if placed:\n            abs_cells, other = placed\n            used |= set(abs_cells); path += p; fails = 0\n            prev_exit = other\n            if other[0] == (r - 1 if down else 0):\n                return path\n        else:\n            fails += 1\n    return path\n"
 },
 {
  "id": "time-2018",
  "title": "Time",
  "contest": "2018-2019 · Finals #3",
  "difficulty": "Medium",
  "tags": [
   "Math",
   "Dates"
  ],
  "func": "solve",
  "description": "<div class=\"site-io\"><b>On this site</b> you write <code>solve(data)</code> for one test case at a time.<br><b>data</b>: one line: <code>YYYY/MM/DD HH:MM:SS</code>.<br><b>return</b>: the elapsed seconds since 2019/05/25 12:00:00.</div><p>Planet ACSL is adopting a new calendar today at noon (May 25, 2019, 12:00:00). It is\nsimilar to Earth’s calendar, but each day is 25 hours long, each hour is 45 minutes long, and each minute\nis 80 seconds. There are 12 months in each year, January through December, with the same number of\ndays in each month as in the Earth calendar. However, February is always 28 days long. There are 4\nmonths with leap days: an extra day is added to April in years that are divisible by 3; an extra 2 days are\nadded to September in years that are divisible by 5; and an extra 3 days are added to both June and\nNovember in years that are divisible by 7, but not by 3 and not by 5.</p><p>INPUT: There will be 10 lines of input. Each line will contain a date and a time in the format\nYYYY/MM/DD HH:MM:SS. A single space will separate the date and the time. The date and time given\nwill be prior to the beginning of the year 2100. We guarantee that all dates and times will be valid dates\nand times for this new calendar.\n</p><p>OUTPUT: For each input, print the number of seconds that have elapsed since the calendar was adopted. </p>",
  "starter": "def solve(data: str):\n    # data: one line: YYYY/MM/DD HH:MM:SS\n    # return: the elapsed seconds since 2019/05/25 12:00:00\n    return \"\"\n",
  "samples": [
   {
    "input": "2019/06/01 14:00:00",
    "output": "637200"
   },
   {
    "input": "2020/12/25 21:04:15",
    "output": "52322735"
   },
   {
    "input": "2035/02/28 24:44:79",
    "output": "519436799"
   },
   {
    "input": "2019/05/25 24:41:29",
    "output": "46509"
   },
   {
    "input": "2025/05/25 24:05:02",
    "output": "198043602"
   }
  ],
  "tests": [
   {
    "input": "2032/12/05 14:00:70",
    "output": "445957270"
   },
   {
    "input": "2040/09/32 21:04:75",
    "output": "703472795"
   },
   {
    "input": "2044/11/33 24:01:01",
    "output": "841003281"
   },
   {
    "input": "2059/04/30 10:10:10",
    "output": "1315973610"
   },
   {
    "input": "2065/09/32 00:30:05",
    "output": "1527349205"
   },
   {
    "input": "2072/06/33 12:35:78",
    "output": "1749692878"
   },
   {
    "input": "2087/11/30 23:44:60",
    "output": "2258053180"
   },
   {
    "input": "2099/12/31 24:44:79",
    "output": "2656306799"
   }
  ],
  "hints": [
   "Convert any date-time to seconds since the start of 2019, then subtract the value for the adoption moment.",
   "A day has 25 × 45 × 80 = 90,000 seconds. Write a days_in_month(year, month) helper for the leap rules."
  ],
  "solution": "MONTH_DAYS = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31]\n\n\ndef _days_in_month(y, m):\n    d = MONTH_DAYS[m - 1]\n    if m == 4 and y % 3 == 0: d += 1\n    if m == 9 and y % 5 == 0: d += 2\n    if m in (6, 11) and y % 7 == 0 and y % 3 and y % 5: d += 3\n    return d\n\n\ndef _abs_seconds(y, mo, d, h, mi, s):\n    days = 0\n    for yy in range(2019, y):\n        days += sum(_days_in_month(yy, m) for m in range(1, 13))\n    days += sum(_days_in_month(y, m) for m in range(1, mo))\n    days += d - 1\n    return ((days * 25 + h) * 45 + mi) * 80 + s\n\n\ndef solve(data):\n    date, tm = data.split()\n    y, mo, d = map(int, date.split(\"/\")); h, mi, s = map(int, tm.split(\":\"))\n    return _abs_seconds(y, mo, d, h, mi, s) - _abs_seconds(2019, 5, 25, 12, 0, 0)\n"
 },
 {
  "id": "digit-expression-2018",
  "title": "Digit Expression",
  "contest": "2018-2019 · Finals #4",
  "difficulty": "Hard",
  "tags": [
   "Brute Force",
   "Expressions"
  ],
  "func": "solve",
  "description": "<div class=\"site-io\"><b>On this site</b> you write <code>solve(data)</code> for one test case at a time.<br><b>data</b>: one line: a string of digits.<br><b>return</b>: the number of valid expressions.</div><p>Given a string of digits, find all valid mathematical expressions that can be formed\nby placing binary operators between various digits subject to the following rules: </p><p>1. Just the binary operators +, - and * will be used. They can be used at most once in each\nexpression, and in any order.\n</p><p>2. Each expression must have at least one operator.\n</p><p>3. Operands may not start with a 0.\n</p><p>4. The result must be a positive integer.\n</p><p>5. All the digits must be used in each expression and in the original order.</p><p>Example 1: The string of digits 1504 results in the following valid mathematical expressions:</p><p>● Using one operator: 1 + 504 = 505 150 + 4 = 154 150 - 4 = 146\n</p><p>                                        1 * 504 = 504 150 * 4 = 600\n</p><p>● Using two operators: 1 + 50 * 4 = 201 1 + 50 - 4 = 47 1 * 50 - 4 = 46 1 * 50 + 4 = 54\n</p><p>● Using all three operators: no expressions are valid </p><p>Therefore there are 9 valid expressions. </p><p>Example 2: The string 1200032 is more complicated. The number can be separated in 7 ways:\n</p><p>1 2000 3 2 1 2000 32 12000 3 2 12000 32 1 20003 2 120003 2 1 200032\n</p><p>Now, consider each in turn. In the case of “1 2000 3 2”, there are spots for 3 operators, so there\nare potentially 3*2*1 = 6 expressions. However, not all 6 expressions give positive values. Once\nall values have been determined, count the number of valid expressions. There are 26 valid\nexpressions.</p><p><b>INPUT</b>: There will 10 lines of input. Each will contain a string of at most 32 digits.\n</p><p><b>OUTPUT</b>: Print the number of valid expressions that can be generated using the rules above. </p><div class=\"site-notes\"><b>Notes about the data</b><ul><li>For <code>02004000600008</code> the official answer (26) treats the leading 0 of the whole input as absent; the reference solution does the same.</li></ul></div>",
  "starter": "def solve(data: str):\n    # data: one line: a string of digits\n    # return: the number of valid expressions\n    return \"\"\n",
  "samples": [
   {
    "input": "1200032",
    "output": "26"
   },
   {
    "input": "32168",
    "output": "49"
   },
   {
    "input": "987654",
    "output": "101"
   },
   {
    "input": "1357",
    "output": "23"
   },
   {
    "input": "24680",
    "output": "21"
   }
  ],
  "tests": [
   {
    "input": "314159265",
    "output": "361"
   },
   {
    "input": "500321",
    "output": "33"
   },
   {
    "input": "8000000",
    "output": "0"
   },
   {
    "input": "60302010",
    "output": "25"
   },
   {
    "input": "9870000000",
    "output": "7"
   },
   {
    "input": "50400300020000100000",
    "output": "45"
   },
   {
    "input": "908070605040302010",
    "output": "377"
   },
   {
    "input": "02004000600008",
    "output": "26"
   }
  ],
  "hints": [
   "Choose 1–3 cut points (itertools.combinations), then every ordering of distinct operators (itertools.permutations).",
   "Evaluate with normal precedence (* before + and −) and count results that are positive."
  ],
  "solution": "from itertools import permutations\n\n\ndef solve(data):\n    s = data.strip().lstrip(\"0\")      # the official answers ignore leading zeros of the whole string\n    n = len(s)\n    count = 0\n    for k in range(1, 4):  # number of operators\n        for cuts in __import__(\"itertools\").combinations(range(1, n), k):\n            parts = [s[i:j] for i, j in zip((0,) + cuts, cuts + (n,))]\n            if any(len(p) > 1 and p[0] == \"0\" for p in parts) or any(p == \"0\" for p in parts):\n                continue\n            for ops in permutations(\"+-*\", k):\n                expr = parts[0] + \"\".join(o + p for o, p in zip(ops, parts[1:]))\n                if eval(expr) > 0:\n                    count += 1\n    return count\n"
 },
 {
  "id": "pretty-print-2018",
  "title": "Pretty Print",
  "contest": "2018-2019 · Finals #5",
  "difficulty": "Medium",
  "tags": [
   "String",
   "Parsing"
  ],
  "func": "solve",
  "description": "<div class=\"site-io\"><b>On this site</b> you write <code>solve(data)</code> for one test case at a time.<br><b>data</b>: several lines: K on the first line, then the unformatted program.<br><b>return</b>: the formatted K-th line with each run of spaces replaced by its length.</div><p>Given a valid ACSL Assembly Language program but with the spacing and line breaks not\naligned, format the program using the following rules: </p><p>● Each command is on a separate line.\n</p><p>● Each line has up to 3 left-justified columns: The label, opcode, and loc fields. Some lines will not\nhave a label. Some lines will not have a loc.\n</p><p>● The width of the label and opcode columns is the width of the maximum label or opcode,\nrespectively.\n</p><p>● A single space separates the maximum label or opcode from the next column. Multiple spaces\nwill separate the columns which are not the maximum length; do not use tabs.\n</p><p>● The label and loc fields are case-sensitive; do not change them from what is input. The opcode\nmust be in all capital letters.\n</p><p>● The line ends at the end of the loc field, or the end of the opcode, for those commands that do not\nallow loc fields.</p><p>Here is an example:</p><p><img src=\"img/607b1913550b6-1618680083.JPG\" style=\"max-width:100%;height:auto;background:#fff\"/></p><p>INPUT: The input for this program will be a set of valid ACSL Assembly Language programs. Each will\nbe preceded by a line with one integer, K, and each program will end with a single blank line, or the end\nof the input file. The input program may contain both spaces and tabs.\n</p><p>OUTPUT: Print the Kth line of the formatted program replacing spaces with a number representing the\nnumber of spaces in that part of the line.</p>",
  "starter": "def solve(data: str):\n    # data: several lines: K on the first line, then the unformatted program\n    # return: the formatted K-th line with each run of spaces replaced by its length\n    return \"\"\n",
  "samples": [
   {
    "input": "5\nA DC 8\nB DC -2 C DC 3\nLOAD B mult C ADD A\nDIV B\nsub A\nEnd",
    "output": "2MULT1C"
   },
   {
    "input": "4\nBeta19 READ Alpha\nPRINT Alpha\nBG Done BU Beta19 Done END",
    "output": "7BU4Beta19"
   },
   {
    "input": "11\nRead Num\nA DC 1 Start LOAD Num\nSUB =1 BE Rslt\nStore Num Load A ADD =2\nSTORE A BU Start\nRslt END",
    "output": "Rslt2END"
   },
   {
    "input": "3\nRead input lOAD input Top Sub =1\nBE done SToRE Answer bu Top done\nend",
    "output": "Top2SUB3=1"
   },
   {
    "input": "10\nLOAD value SUB num Bl low equal\nLoaD value add num bG high low Load\nvalue SUB value BE equal high Store ans Print\nans end value dc\n45 num DC 47",
    "output": "high2STORE1ans"
   }
  ],
  "tests": [
   {
    "input": "14\nLOAD Aval Sub bValue Store Ans bu lbl3 l2 LOAD Aval Add bValue Store\nAns bu printIt lbl3 load bValue Mult Aval store ans BU l2 done end\nprintIt print ans BU done Aval dc 5 bValue dc 3",
    "output": "printIt1PRINT1ans"
   },
   {
    "input": "4\nLOAD aX\nDIV Byz store aX Top LOAD aX div\nByz STORE aX LOAD\nnumber Sub =2 STORE number BG Top PRINT\nnumber\nEND Ax dc\n31 Byz DC 2 number\nDC 10",
    "output": "Top4LOAD2aX"
   },
   {
    "input": "15\nfactor DC 2 num DC\n288 count\ndc 0 Top LOAD num\nDIV factor store num\nLOAD count SUB =1 Store count BE\nPart LOAD factor ADD =1 STORE\nfactor BU Top Part LOAD count print count END",
    "output": "Part3LOAD2count"
   },
   {
    "input": "10\nstart dc 10 part DC 2 stop\nDC 5 Start\nLOAD start SUB part BG Part\nLOAD part MULT stop\nBL Stop Part LOAD start\nadd stop BE Start Stop\nLOAD start DIV part store stop PRINT stop END",
    "output": "Part2LOAD2start"
   },
   {
    "input": "7\nminimum dc 10000 top read number\nload number be stop sub\nminimum bl change stop\nprint minimum end change\nstore minimum bu top",
    "output": "stop4PRINT1minimum"
   },
   {
    "input": "6\nCX dc 2 Num Dc\n288 TOP Load Num\ndiv CX Mult CX Store\nX Load Num\nSUB X BE PART LOAD CX Add\n=1 Store CX BU\nTOP PART Print CX\nLoad Num\nsub CX be TOP Load Num DIV CX Store Num\nbu TOP Stop\nEnd",
    "output": "5STORE1X"
   },
   {
    "input": "22\nCNT dc 10 MAXI dc\n0 load =0 store TOTAL Start read VAL load\nTOTAL add VAL store TOTAL load CNT sub =1\nstore CNT load VAL sub MAXI bu\nStart Next load TOTAL div CNT store AVG\nprint AVG bg Final Stop\nend Final print MAXI bu Stop",
    "output": "6BU4Stop"
   }
  ],
  "hints": [
   "Read tokens: a token that is not an opcode is a label; every opcode except END is followed by a loc.",
   "Column widths are the longest label and the longest opcode; one space follows each column."
  ],
  "solution": "import re\n\n\nOPCODES = {\"LOAD\", \"STORE\", \"ADD\", \"SUB\", \"MULT\", \"DIV\", \"BG\", \"BE\", \"BL\", \"BU\", \"READ\", \"PRINT\", \"DC\", \"END\"}\n\n\ndef solve(data):\n    lines = data.strip(\"\\n\").splitlines()\n    k = int(lines[0].strip())\n    toks = \" \".join(lines[1:]).split()\n    cmds = []\n    i = 0\n    while i < len(toks):\n        label = \"\"\n        if toks[i].upper() not in OPCODES:\n            label = toks[i]; i += 1\n        op = toks[i].upper(); i += 1\n        loc = \"\"\n        if op != \"END\" and i < len(toks):\n            loc = toks[i]; i += 1\n        cmds.append((label, op, loc))\n    lw = max(len(l) for l, o, x in cmds)\n    ow = max(len(o) for l, o, x in cmds)\n    label, op, loc = cmds[k - 1]\n    line = label.ljust(lw) + \" \" + (op.ljust(ow) + \" \" + loc if loc else op)\n    return re.sub(r\" +\", lambda m: str(len(m.group())), line)\n"
 },
 {
  "id": "ninety-nine-2017",
  "title": "Ninety-Nine",
  "contest": "2017-2018 · Contest #1",
  "difficulty": "Medium",
  "tags": [
   "Simulation",
   "Cards"
  ],
  "func": "solve",
  "description": "<div class=\"site-io\"><b>On this site</b> you write <code>solve(data)</code> for one test case at a time.<br><b>data</b>: one line: the starting total, the player's 3 cards, then the remaining cards.<br><b>return</b>: the final total and the winner, e.g. <code>103, player</code>.</div><p>PROBLEM: ACSL Ninety-Nine is a two-player card game played with a standard deck of 52-\ncards (2 – 9, T, J, Q, K, A). To start, each player is dealt 3 cards and the remaining cards are\nplaced face down on the table (the pile). In an actual game the point total is set to zero, but for\nthis program an initial point total will be given. Each player in turn puts down one card and\nchanges the point total according to the point value of his card and then selects a card from the\ntop of the pile. Each card adds its face value in points (e.g. a 5 is worth five points, a T is worth\n10 points, a J is worth 11 points, a Q is worth 12 points, a K is worth 13 points and an A is\nworth 14 points) except for certain cards that have special values or meanings:</p><p><span>•</span> A 9 is a pass (and does not change point total).\n</p><p><span>• </span>A T subtracts 10 points from the total.</p><p><span>•</span> An A adds either 1 or 14 to the point total. The 14 is played first as long as it does not put\nthe point total over 99.  </p><p>Cards are played using the following rule: Play the largest face value card.\n</p><p>The game ends when the card played puts the point total over 99. </p><p>INPUT: There will be 5 lines of input. Each line will contain an integer followed by 10 onecharacter strings. The integer gives the initial point total. The first 3 one-character strings will\nrepresent the 3 cards dealt to the player. The remaining one-character strings will be, in order,\nthe card picked by the player and the card played by the dealer.\n</p><p>OUTPUT: For each line of input, print the point total when the game ends and who won (player\nor dealer). We guarantee the data will always produce a winner. </p><p>Ex: In Sample Input #1, the point total starts at 75. The player gets 3 cards: 7, 3 and 8. He plays\nthe largest card – the 8. The point total is now 83. The player picks the next card – an 8. The\ndealer plays the 7. The point total is now 90. The player has a 7, a 3 and an 8. He plays the 8\nand the point total is now 98. The player picks the next card the T. The dealer plays the 5. The\npoint total is now 103. The game ends and the player wins. The remaining cards on the input\nline are not used. </p><div class=\"site-notes\"><b>Notes about the data</b><ul><li>Listed on the course site as \"Contest 1: Duplicates\".</li></ul></div>",
  "starter": "def solve(data: str):\n    # data: one line: the starting total, the player's 3 cards, then the remaining cards\n    # return: the final total and the winner, e.g. 103, player\n    return \"\"\n",
  "samples": [
   {
    "input": "75, 7, 3, 8, 8, 7, T, 5, 9, A, 6",
    "output": "103, player"
   },
   {
    "input": "80, 9, T, 7, 8, K, A, 3, 5, Q, T",
    "output": "107, dealer"
   },
   {
    "input": "94, 4, 2, 2, 7, T, 3, A, 5, J, K",
    "output": "110, player"
   },
   {
    "input": "80, 6, 6, 4, T, 9, 8, 6, 5, Q, K",
    "output": "102, player"
   },
   {
    "input": "90, T, 8, 5, 9, 9, Q, K, A, J, 8",
    "output": "105, dealer"
   }
  ],
  "tests": [
   {
    "input": "65, 5, 6, 7, 8, 9, T, J, Q, K, A",
    "output": "106, dealer"
   },
   {
    "input": "74, A, 2, 9, T, 9, 7, A, 9, 8, A",
    "output": "100, player"
   },
   {
    "input": "55, A, K, Q, J, T, A, K, Q, J, T",
    "output": "110, player"
   },
   {
    "input": "59, A, T, K, A, Q, A, T, 7, 9, 4",
    "output": "103, dealer"
   },
   {
    "input": "70, T, Q, 9, 9, A, Q, J, K, Q, T",
    "output": "109, dealer"
   }
  ],
  "hints": [
   "The player always plays the highest face-value card, then draws; the dealer plays the next card from the list.",
   "9 = pass, T = −10, A = +14 unless that passes 99, then +1. Whoever goes over 99 loses."
  ],
  "solution": "NN_VAL = {\"T\": 10, \"J\": 11, \"Q\": 12, \"K\": 13, \"A\": 14, **{str(i): i for i in range(2, 10)}}\n\n\ndef solve(data):\n    t = [x.strip() for x in data.split(\",\")]\n    total = int(t[0])\n    hand = t[1:4]\n    rest = t[4:]\n\n    def play(card, total):\n        if card == \"9\":\n            return total\n        if card == \"T\":\n            return total - 10\n        if card == \"A\":\n            return total + 14 if total + 14 <= 99 else total + 1\n        return total + NN_VAL[card]\n\n    k = 0\n    while True:\n        card = max(hand, key=lambda c: NN_VAL[c])\n        hand.remove(card)\n        total = play(card, total)\n        if total > 99:\n            return f\"{total}, dealer\"\n        hand.append(rest[k]); k += 1\n        total = play(rest[k], total); k += 1\n        if total > 99:\n            return f\"{total}, player\"\n"
 },
 {
  "id": "enclosure-2017",
  "title": "Enclosure",
  "contest": "2017-2018 · Contest #2",
  "difficulty": "Hard",
  "tags": [
   "String",
   "Expressions"
  ],
  "func": "solve",
  "description": "<div class=\"site-io\"><b>On this site</b> you write <code>solve(data)</code> for one test case at a time.<br><b>data</b>: one line: the expression (spaces between tokens; the minus may be the character –).<br><b>return</b>: the 1-based character positions where the missing symbol fits, separated by <code>, </code>.</div><p>PROBLEM: Given string data input representing a mathematical expression, determine the\npossible location(s) of the missing symbol of enclosure. Although we show spaces between\ncharacters for readability, the input strings will have no spaces. All operands will be one-digit or\ntwo-digit integers. The order of evaluation for the symbols is parentheses and then brackets.\n</p><p>Given [ 2 + 3 * 8 – 3 ) ] + 6. There is a missing parenthesis. A left parenthesis is missing.\nIt could be correctly placed in several locations: </p><p>[ ( 2 + 3 * 8 – 3 ) ] + 6 Location 2\n</p><p>[ 2 + ( 3 * 8 – 3 ) ] + 6 Location 4\n</p><p>[ 2 + 3 * ( 8 – 3 ) ] + 6 Location 6 </p><p>INPUT: There will be five lines of input. Each line will contain a string of characters with no\nspaces representing a mathematical expression. Each symbol of enclosure will be used at most\nonce. Each expression will have just 1 missing symbol of enclosure. The operators used will be:\n+, −, * and /.\n</p><p>OUTPUT: For each line of input, list all the locations in that expression where the missing\nsymbol of enclosure could be correctly placed. Note: single operands are never enclosed. </p><div class=\"site-notes\"><b>Notes about the data</b><ul><li>Listed on the course site as \"Contest 2: Walk\".</li></ul></div>",
  "starter": "def solve(data: str):\n    # data: one line: the expression (spaces between tokens; the minus may be the character –)\n    # return: the 1-based character positions where the missing symbol fits, separated by , \n    return \"\"\n",
  "samples": [
   {
    "input": "[ 2 + 3 * 8 - 3 ) ] + 6",
    "output": "2, 4, 6"
   },
   {
    "input": "[ ( 2 - 5 ) + 6",
    "output": "7, 9"
   },
   {
    "input": "[ ( 5 + 5 - 2 ] * 5",
    "output": "6, 8"
   },
   {
    "input": "13 - [ ( 6 + 18 ) / 3 * 22",
    "output": "11, 13, 16"
   },
   {
    "input": "[ 4 / ( 12 - 8 / 4 * 25 ]",
    "output": "9, 11, 14"
   }
  ],
  "tests": [
   {
    "input": "12 + [ 10 / ( 2 - 3 ] * 8",
    "output": "12"
   },
   {
    "input": "45 / 5 / ( 3 + 2 ) * 3 ] * 5",
    "output": "1, 4, 6"
   },
   {
    "input": "1 + [ 2 - ( 3 * 4 / 5 ] * 6",
    "output": "10, 12"
   },
   {
    "input": "32 / 4 ) * 2",
    "output": "1"
   },
   {
    "input": "99 / 3 / 3 * 2 / 5 - 6 )",
    "output": "1, 4, 6, 8, 10"
   }
  ],
  "hints": [
   "Find which of ( ) [ ] is missing, then try inserting it at every position.",
   "Positions count characters with the spaces removed, so a 2-digit number takes 2 positions.",
   "Valid: balanced, at least an operand-operator-operand inside, sits where an operand could start/end, and ( ) inside [ ]."
  ],
  "solution": "import re\n\n\ndef solve(data):\n    s = data.replace(\" \", \"\").replace(\"\\u2013\", \"-\").replace(\"\\u2212\", \"-\")\n    toks = re.findall(r\"\\d+|[-+*/()\\[\\]]\", s)\n    pairs = {\"(\": \")\", \"[\": \"]\"}\n    present = set(t for t in toks if t in \"()[]\")\n    missing = next(ch for o, c in pairs.items() for ch in (o, c) if (o in present) != (c in present) and ch not in present)\n\n    def valid(seq):\n        st = []\n        for k, t in enumerate(seq):\n            if t in \"([\":\n                st.append((t, k))\n            elif t in \")]\":\n                if not st or pairs[st[-1][0]] != t:\n                    return False\n                o, ko = st.pop()\n                inner = seq[ko + 1:k]\n                if len(inner) < 3:            # single operands are never enclosed\n                    return False\n                if inner[0] in \"+-*/\" or inner[-1] in \"+-*/\":\n                    return False\n                if t == \")\" and \"[\" in inner:  # parentheses are evaluated before brackets\n                    return False\n            elif False:\n                pass\n        if st:\n            return False\n        # an enclosure must sit where an operand could: after an operator / start, before an operator / end\n        for k, t in enumerate(seq):\n            if t in \"([\":\n                if k > 0 and seq[k - 1] not in \"+-*/([\":\n                    return False\n            if t in \")]\":\n                if k + 1 < len(seq) and seq[k + 1] not in \"+-*/)]\":\n                    return False\n        if \"[\" in seq and \"(\" in seq:\n            # parentheses must be inside the brackets\n            if seq.index(\"(\") < seq.index(\"[\") or seq.index(\")\") > seq.index(\"]\"):\n                return False\n        return True\n\n    locs = []\n    for pos in range(len(toks) + 1):\n        seq = toks[:pos] + [missing] + toks[pos:]\n        if valid(seq):\n            locs.append(sum(len(t) for t in toks[:pos]) + 1)   # 1-based character position\n    return \", \".join(map(str, locs))\n"
 },
 {
  "id": "walk-2017",
  "title": "Walk",
  "contest": "2017-2018 · Contest #3",
  "difficulty": "Hard",
  "tags": [
   "Grid",
   "Simulation"
  ],
  "func": "solve",
  "description": "<div class=\"site-io\"><b>On this site</b> you write <code>solve(data)</code> for one test case at a time.<br><b>data</b>: 2 lines: the 8 hex row values, then one walk <code>row, col, direction, moves</code>.<br><b>return</b>: the final location as <code>row, col</code>.</div><p>PROBLEM: Given an array containing both 1’s and 0’s to direct a walker along a path, find the\nending location of the walker. This problem will use an 8x8 array. In the diagram below,\nlocation (1, 1) is at the upper left hand corner of the array and contains a 0. If the walker\nencounters a 0, he continues in the direction he entered that array location. If he encounters a 1,\nthe direction depends on the direction the walker enters that location and the turn value at that\nlocation. Each 1 location starts out as a 90 degree turn but increases by 90 degrees each time it is\nreentered.\n</p><p>If the walker enters (2, 2) from the Left, 90 degrees is a vertical move up, 180 continues in the\nsame direction, 270 degrees is a vertical move down and 360 degrees (or 0 degrees) is a move in\nthe opposite direction. See Diagram #1.\n</p><p>If the walker enters (2, 2) from the Right, 90 degrees is a vertical move down, 180 degrees\ncontinues in the same direction, 270 degrees is a vertical move up and 360 degrees is a move in\nthe opposite direction. See Diagram #2.\n</p><p>If the walker enters (2, 2) from Below, 90 degrees is a move to the left, 180 degrees continues in\nthe same direction, 270 degrees is a move to the right and 360 degrees is a move in the opposite\ndirection. See Diagram #3.\n</p><p>If the walker enters (2, 2) from Above, 90 degrees is a move to the right, 180 degrees continues\nin the same direction, 270 degrees is a move to the left and 360 degrees is a move in the opposite\ndirection. See Diagram #4.\n</p><p>If a cell value directs a walker to a boundary of the array, he is transported to the opposite side of\nthe array. Ex. If a move starts at (2, 8) and must go right, then the move will be to (2, 1). </p><p><img src=\"img/604cd7133fd6a-1615648531.JPG\" style=\"max-width:100%;height:auto;background:#fff\"/></p><p>INPUT: There will be 6 lines of input. The first line will contain 8 hexadecimal values that\nwhen converted to binary will give the row values of the array. If the conversion produces fewer\nthan 8 characters fill with leading zeros. Row #1 is at the top of the array shown above and starts\nwith location (1, 1) on the left. Inputs 2-6 will each contain two integers giving the starting\nlocation in row/col order, a one-character string giving the direction Above, Below, Left, Right\nand an integer giving the number of moves to make. Always revert back to the original array to\nstart each walk.\n</p><p>OUTPUT: For each line of input (2 – 6) print the final location of the walker in row/col order. </p><div class=\"site-notes\"><b>Notes about the data</b><ul><li>Listed on the course site as \"Contest 3: Enclosure\". The site's one-row-per-case table is misaligned; cases come from its grouped data.</li></ul></div>",
  "starter": "def solve(data: str):\n    # data: 2 lines: the 8 hex row values, then one walk row, col, direction, moves\n    # return: the final location as row, col\n    return \"\"\n",
  "samples": [
   {
    "input": "C, C7, 85, D6, 46, D7, E6, 87\n2, 3, L, 2",
    "output": "2, 5"
   },
   {
    "input": "C, C7, 85, D6, 46, D7, E6, 87\n2, 7, B, 8",
    "output": "2, 5"
   },
   {
    "input": "C, C7, 85, D6, 46, D7, E6, 87\n4, 5, R, 3",
    "output": "6, 4"
   },
   {
    "input": "C, C7, 85, D6, 46, D7, E6, 87\n6, 7, A, 5",
    "output": "3, 7"
   },
   {
    "input": "C, C7, 85, D6, 46, D7, E6, 87\n8, 8, L, 7",
    "output": "6, 1"
   }
  ],
  "tests": [
   {
    "input": "B2, F, F3, A1, 4E, 3, 78, BC\n1, 4, L, 5",
    "output": "1, 5"
   },
   {
    "input": "B2, F, F3, A1, 4E, 3, 78, BC\n6, 5, B, 9",
    "output": "5, 3"
   },
   {
    "input": "B2, F, F3, A1, 4E, 3, 78, BC\n4, 3, A, 7",
    "output": "3, 7"
   },
   {
    "input": "B2, F, F3, A1, 4E, 3, 78, BC\n8, 8, R, 12",
    "output": "3, 5"
   },
   {
    "input": "B2, F, F3, A1, 4E, 3, 78, BC\n1, 1, A, 20",
    "output": "8, 6"
   }
  ],
  "hints": [
   "Convert each hex value to 8 bits to get the grid.",
   "Count how many times each 1-cell has been entered: 1st → 90°, 2nd → 180°, 3rd → 270°, 4th → 360°, then repeat.",
   "Moves wrap around the edges of the 8 × 8 grid."
  ],
  "solution": "def solve(data):\n    ls = [l.strip() for l in data.strip().splitlines() if l.strip()]\n    hexes = [h.strip() for h in ls[0].split(\",\")]\n    grid0 = [[int(b) for b in bin(int(h, 16))[2:].zfill(8)] for h in hexes]\n    out = []\n    dirs = {\"U\": (-1, 0), \"D\": (1, 0), \"L\": (0, -1), \"R\": (0, 1)}\n    enter_move = {\"L\": \"R\", \"R\": \"L\", \"B\": \"U\", \"A\": \"D\"}  # entering from the left means moving right\n    for line in ls[1:]:\n        r, c, d, n = [x.strip() for x in line.split(\",\")]\n        r, c, n = int(r) - 1, int(c) - 1, int(n)\n        turns = {}\n        move = enter_move[d]\n        # the starting square is treated as being entered from direction d\n        for step in range(n + 1):\n            if grid0[r][c] == 1:\n                turns[(r, c)] = turns.get((r, c), 0) + 1\n                deg = (turns[(r, c)] % 4) or 4  # 1:90 2:180 3:270 4:360\n                left_turn = {\"R\": \"U\", \"U\": \"L\", \"L\": \"D\", \"D\": \"R\"}\n                right_turn = {v: k for k, v in left_turn.items()}\n                back = {\"R\": \"L\", \"L\": \"R\", \"U\": \"D\", \"D\": \"U\"}\n                if deg == 1:\n                    move = left_turn[move]\n                elif deg == 3:\n                    move = right_turn[move]\n                elif deg == 4:\n                    move = back[move]\n            if step == n:\n                break\n            dr, dc = dirs[move]\n            r, c = (r + dr) % 8, (c + dc) % 8\n        out.append(f\"{r + 1}, {c + 1}\")\n    return \"\\n\".join(out)\n"
 },
 {
  "id": "duplicates-2017",
  "title": "Duplicates",
  "contest": "2017-2018 · Contest #4",
  "difficulty": "Medium",
  "tags": [
   "Array",
   "Simulation"
  ],
  "func": "solve",
  "description": "<div class=\"site-io\"><b>On this site</b> you write <code>solve(data)</code> for one test case at a time.<br><b>data</b>: the full list of commands, one per line.<br><b>return</b>: the 5 REPORT strings (a list, or one per line).</div><p>PROBLEM: Consider a sorted array containing the letters ABRACADABRACABOB:</p><p><img src=\"img/604cd75c08a1d-1615648604.JPG\" style=\"max-width:100%;height:auto;background:#fff\"/></p><p>The array at this point is 16 elements long, but there are many duplicate elements. We can save space if\nwe keep a single copy of each letter (the array “LETTERS”), and also an auxiliary array with the count of\nthe number of times that each letter appears (the array “COUNTS”):</p><p><img src=\"img/604cd77a98dc4-1615648634.JPG\" style=\"max-width:100%;height:auto;background:#fff\"/></p><p>There is some extra overhead in maintaining the auxiliary array. When a letter that you haven’t seen\nbefore is added, a new slot must be made in both arrays; when you add a letter that is already in the array\nof letters, the counter in the auxiliary array is incremented; and finally, when you delete a letter, you\ndecrement the counter in the auxiliary array. However, when the counter hits zero, you remove the item\nfrom the LETTERS array and you remove the corresponding entry in the COUNTS array. </p><p>Continuing with the example above, let’s add the letters BATH:</p><p><img src=\"img/604cd7ab3f9ab-1615648683.JPG\" style=\"max-width:100%;height:auto;background:#fff\"/></p><p>INPUT: You’ll process 4 commands: RESET, ADD, DELETE, and REPORT. </p><p> The “RESET xxx” command clears the arrays and also erases the history of what happened in\neach position of the arrays. Then, adds the letters in xxx, one at a time. </p><p> The “ADD xxx” command adds the letters in xxx, one at a time.\n</p><p> The “DELETE xxx” command removes the letters in xxx, one at a time. If a letter is not in the\narray of letters, just ignore it.\n</p><p> The “REPORT N” command requires you to print the historical contents of the Nth element of the\nLETTERS array each time it changes, since the last time a RESET command was processed.  </p><p>For example, the commands “RESET abracadabracabob”, “ADD bath”, “DELETE boa” results in the\narrays show above. “REPORT 3” has a value of “RC” because element 3 of the LETTERS array had an\nR, and later contained a C.\n</p><p>In the RESET, ADD, DELETE commands, ignore all non-letters in the string and convert all lower-case\nletters to uppercase. A RESET command will be the first input line. </p><p>OUTPUT: After each REPORT command, print a string that is the elements of the Nth position of the\narray over time. There will be 5 REPORT commands </p><div class=\"site-notes\"><b>Notes about the data</b><ul><li>Listed on the course site as \"Contest 4: Ninety-Nine\".</li></ul></div>",
  "starter": "def solve(data: str):\n    # data: the full list of commands, one per line\n    # return: the 5 REPORT strings (a list, or one per line)\n    return \"\"\n",
  "samples": [
   {
    "input": "RESET abracadabracabob\nREPORT 3\nREPORT 5\nADD BATH\nDELETE boa\nREPORT 5\nDELETE drr\nREPORT 5\nRESET American Computer Science League\nADD Computer\nDELETE Computer\nDELETE COMPUTER\nREPORT 10",
    "output": "RC\nRO\nROH\nROHRT\nUTSRPRS"
   }
  ],
  "tests": [
   {
    "input": "RESET simple simon\nREPORT 4\nADD simply said something slowly\nREPORT 4\nDELETE so say something\nREPORT 4\nRESET peter piper picked a peck of pickled\nREPORT 7\nDELETE pickled\nDELETE sunflowers\nADD pickled\nADD sunflowers\nREPORT 5",
    "output": "SPM\nSPMLIHG\nSPMLIHGHIL\nTRPOK\nTRPKIFIF"
   }
  ],
  "hints": [
   "Keep LETTERS and COUNTS side by side; insert new letters in sorted order.",
   "After every single letter added or deleted, append the letter now at each position to that position's history if it changed."
  ],
  "solution": "def solve(data):\n    ls = [l.strip() for l in data.strip().splitlines() if l.strip()]\n    letters, counts, hist, out = [], [], {}, []\n\n    def record():\n        for i, ch in enumerate(letters):\n            h = hist.setdefault(i, [])\n            if not h or h[-1] != ch:\n                h.append(ch)\n\n    for line in ls:\n        cmd, _, arg = line.partition(\" \")\n        cmd = cmd.upper()\n        if cmd == \"REPORT\":\n            out.append(\"\".join(hist.get(int(arg) - 1, [])))\n            continue\n        if cmd == \"RESET\":\n            letters, counts, hist = [], [], {}\n        for ch in arg.upper():\n            if not ch.isalpha():\n                continue\n            if cmd in (\"RESET\", \"ADD\"):\n                if ch in letters:\n                    counts[letters.index(ch)] += 1\n                else:\n                    k = 0\n                    while k < len(letters) and letters[k] < ch:\n                        k += 1\n                    letters.insert(k, ch); counts.insert(k, 1)\n            elif cmd == \"DELETE\" and ch in letters:\n                k = letters.index(ch)\n                counts[k] -= 1\n                if counts[k] == 0:\n                    del letters[k]; del counts[k]\n            record()\n    return \"\\n\".join(out)\n"
 },
 {
  "id": "pattern-2017",
  "title": "Pattern",
  "contest": "2017-2018 · Finals #1",
  "difficulty": "Medium",
  "tags": [
   "Grid",
   "Bits"
  ],
  "func": "solve",
  "description": "<div class=\"site-io\"><b>On this site</b> you write <code>solve(data)</code> for one test case at a time.<br><b>data</b>: 2 lines: the 8 hex strings of the array, then one subarray <code>r c rows…</code>.<br><b>return</b>: the number of occurrences.</div><p>Given an 8 x 8 array and an rxc subarray, determine how many times the subarray appears in the 8 x 8 array. The subarray may not be rotated or flipped. </p><p><img src=\"img/607b1ad7eeaf9-1618680535.JPG\" style=\"max-width:100%;height:auto;background:#fff\"/></p><p>INPUT: There will be 11 lines of input. The first line, the 8 x 8 array, contains 8 hex strings of\n2 characters each. When each hex character is converted to binary (4 bits each), it will fill the\nrows of the array from top to bottom and from left to right. The sample data below corresponds\nto the array above. The next 10 lines contain subarrays to find. Each line is 2 integers, r and c,\nfollowed by r strings of c binary digits. For example the line 2 3 010 000 represents the subarray\nbelow: </p><p><img src=\"img/607b1ae38e329-1618680547.JPG\" style=\"max-width:100%;height:auto;background:#fff\"/></p><p>OUTPUT: For each subarray, print the number of times that subarray appears in the initial 8 x 8\narray. An array element can be used more than once. If a 1x2 subarray\ncontained\nthen that subarray appears 4 times in the top row of the initial array.</p><p><img src=\"img/607b1aed8bfef-1618680557.JPG\" style=\"max-width:100%;height:auto;background:#fff\"/></p><p></p><div class=\"site-notes\"><b>Notes about the data</b><ul><li>The site's answer column is shifted one row; answers are paired with their subarrays here.</li></ul></div>",
  "starter": "def solve(data: str):\n    # data: 2 lines: the 8 hex strings of the array, then one subarray r c rows…\n    # return: the number of occurrences\n    return \"\"\n",
  "samples": [
   {
    "input": "0C C7 85 D6 46 D7 E6 87\n2 2 00 01",
    "output": "2"
   },
   {
    "input": "0C C7 85 D6 46 D7 E6 87\n2 3 010 000",
    "output": "1"
   },
   {
    "input": "0C C7 85 D6 46 D7 E6 87\n4 1 0 0 1 1",
    "output": "0"
   },
   {
    "input": "0C C7 85 D6 46 D7 E6 87\n1 2 11",
    "output": "15"
   },
   {
    "input": "0C C7 85 D6 46 D7 E6 87\n3 2 10 11 01",
    "output": "1"
   }
  ],
  "tests": [
   {
    "input": "0C C7 85 D6 46 D7 E6 87\n4 4 0000 1100 1000 1101",
    "output": "1"
   },
   {
    "input": "0C C7 85 D6 46 D7 E6 87\n2 2 11 11",
    "output": "5"
   },
   {
    "input": "0C C7 85 D6 46 D7 E6 87\n2 4 0110 0111",
    "output": "2"
   },
   {
    "input": "0C C7 85 D6 46 D7 E6 87\n1 4 0000",
    "output": "3"
   }
  ],
  "hints": [
   "Turn each 2-character hex string into 8 bits to get the rows.",
   "Slide the r × c window over every top-left position and compare row slices."
  ],
  "solution": "def solve(data):\n    ls = [l.strip() for l in data.strip().splitlines() if l.strip()]\n    grid = [\"\".join(bin(int(ch, 16))[2:].zfill(4) for ch in h) for h in ls[0].split()]\n    out = []\n    for line in ls[1:]:\n        t = line.split()\n        r, c = int(t[0]), int(t[1])\n        sub = t[2:2 + r]\n        cnt = sum(1 for i in range(8 - r + 1) for j in range(8 - c + 1)\n                  if all(grid[i + a][j:j + c] == sub[a] for a in range(r)))\n        out.append(str(cnt))\n    return \"\\n\".join(out)\n"
 },
 {
  "id": "compressed-arrays-2017",
  "title": "Compressed Arrays",
  "contest": "2017-2018 · Finals #2",
  "difficulty": "Medium",
  "tags": [
   "Sorting",
   "Greedy"
  ],
  "func": "solve",
  "description": "<div class=\"site-io\"><b>On this site</b> you write <code>solve(data)</code> for one test case at a time.<br><b>data</b>: one line: the string and the frequency.<br><b>return</b>: the letters seen with that frequency in alphabetical order, or <code>NONE</code>.</div><p>Given a character string, calculate a compressed representation of the string using the\nfollowing procedure: </p><p>1. Calculate the frequency of each letter and build a frequency list. Each term of the list is the\nfrequency of the letter followed by the letter. The frequency list is kept in ascending order based\non frequency and in alphabetical order within each frequency. See the list below.\n</p><p>2. Add the first two frequencies in the list and attach the letters keeping all of them in alphabetical\norder. For example, combining the strings 2EK and 3AT would become 5AEKT.\n</p><p>3. Delete these two terms from the list.\n</p><p>4. Add the new frequency term to the list using the rules above. Note: 2EH was inserted between\n2AD and 2O so as to keep the list in frequency order and alphabetical order within that frequency.\n</p><p>5. Repeat from Step 2 until there is just one frequency in the list. </p><p>EXAMPLE: Consider the string HELLOAWORLD. The initial frequency list has 8 terms:\n</p><p>                      1A 1D 1E 1H 1R 1W 2O 3L </p><p>The algorithm works as follows:\n</p><p>Delete 1A and 1D, and insert 2AD into the list: 1E 1H 1R 1W 2AD 2O 3L\n</p><p>Delete 1E and 1H, and insert 2EH into the list: 1R 1W 2AD 2EH 2O 3L\n</p><p>Delete 1R and 1W, and insert 2RWinto the list: 2AD 2EH 2O 2RW 3L\n</p><p>Delete 2AD and 2EH, and insert 4ADEH into the list: 2O 2RW 3L 4ADEH\n</p><p>Delete 2O and 2RW, and insert 4ORW into the list: 3L 4ADEH 4ORW\n</p><p>Delete 3L and 4ADEH, and insert 7ADEHL into the list: 4ORW 7ADEHL\n</p><p>Delete 4ORW and 7ADEHL, and insert 11ADEHLORW into the list: 11ADEHLORW</p><p><b>INPUT</b>: There will be 10 lines of input. Each line will contain a string (all uppercase letters) and a\nfrequency value.\n</p><p><b>OUTPUT</b>: For each input line, perform the algorithm described above. Print all the letters that appear in\nthe algorithm above with the given frequency value. These letters must be printed in alphabetical order\nwith no spaces. If there are no strings with that frequency, then print NONE. </p>",
  "starter": "def solve(data: str):\n    # data: one line: the string and the frequency\n    # return: the letters seen with that frequency in alphabetical order, or NONE\n    return \"\"\n",
  "samples": [
   {
    "input": "HELLOAWORLD 2",
    "output": "ADEHORW"
   },
   {
    "input": "HELLOAWORLD 3",
    "output": "L"
   },
   {
    "input": "HELLOAWORLD 4",
    "output": "ADEHORW"
   },
   {
    "input": "HELLOAWORLD 7",
    "output": "ADEHL"
   },
   {
    "input": "BARRINGTON 3",
    "output": "NONE"
   }
  ],
  "tests": [
   {
    "input": "RHODEISLAND 4",
    "output": "DHILNOR"
   },
   {
    "input": "ABACUSSPACES 3",
    "output": "AS"
   },
   {
    "input": "ICECREAMICE 7",
    "output": "NONE"
   },
   {
    "input": "COFFEECUPS 4",
    "output": "CEFOP"
   },
   {
    "input": "ALLSTARSTUDENTS 5",
    "output": "ANRU"
   }
  ],
  "hints": [
   "Keep (frequency, letters) tuples sorted — Python sorts tuples by frequency then letters.",
   "Record letters for the target frequency both in the initial list and in every merged term."
  ],
  "solution": "from collections import Counter\n\n\ndef solve(data):\n    s, f = data.split()\n    f = int(f)\n    items = sorted((n, ch) for ch, n in Counter(s).items())\n    seen = set()\n    for n, ch in items:\n        if n == f:\n            seen |= set(ch)\n    while len(items) > 1:\n        (n1, a), (n2, b) = items[0], items[1]\n        new = (n1 + n2, \"\".join(sorted(a + b)))\n        items = sorted(items[2:] + [new])\n        if new[0] == f:\n            seen |= set(new[1])\n    return \"\".join(sorted(seen)) or \"NONE\"\n"
 },
 {
  "id": "hexgrid-walks-2017",
  "title": "Hexgrid Walks",
  "contest": "2017-2018 · Finals #3",
  "difficulty": "Medium",
  "tags": [
   "Grid",
   "Coordinates"
  ],
  "func": "solve",
  "description": "<div class=\"site-io\"><b>On this site</b> you write <code>solve(data)</code> for one test case at a time.<br><b>data</b>: one line: the start cell and the moves.<br><b>return</b>: the final cell, e.g. <code>D1</code>.</div><p>Consider the grid of hexagons shown at the right.\nThe grid extends upward infinitely and to the right for 26\ncolumns.\n</p><p><img src=\"img/607b1a5e9fc32-1618680414.JPG\" style=\"max-width:100%;height:auto;background:#fff\"/></p><p>One can move from cell to cell across the borders of the cells.\nThe direction of the move is given by the numbers 1 through 6 as\nshown below: </p><p><img src=\"img/607b1a6b14e1d-1618680427.JPG\" style=\"max-width:100%;height:auto;background:#fff\"/></p><p>For example, starting at B2, the path 22435 would end up at\ncell D1: B2 to C2 to D3 to D2 to E1 to D1. See the diagram at\nthe right.\nIn this program, you will be given a starting location and a\nsequence of moves, you need to report the ending location. If a\nmove would take you off the grid, ignore that move, but\ncontinue to process the remaining moves in the sequence. </p><p><img src=\"img/607b1a759d929-1618680437.JPG\" style=\"max-width:100%;height:auto;background:#fff\"/></p><p><b>INPUT</b>: There will be 10 lines of input. Each line will contain two strings. The first string s is\nthe starting location. It is a letter (A through Z) followed by a number. The second string m\ncontains a series of digits representing the moves (each move is a number 1 through 6). String s\nwill be fewer than 8 characters long, and string m will be fewer than 64 characters long.\n</p><p><b>OUTPUT</b>: For each line of input, print the final location after the moves have been made, as\ndescribed above. </p>",
  "starter": "def solve(data: str):\n    # data: one line: the start cell and the moves\n    # return: the final cell, e.g. D1\n    return \"\"\n",
  "samples": [
   {
    "input": "B2 22435",
    "output": "D1"
   },
   {
    "input": "C4 22435",
    "output": "E3"
   },
   {
    "input": "D6 54166231",
    "output": "C7"
   },
   {
    "input": "E5 162435",
    "output": "E5"
   },
   {
    "input": "E5 162435534261",
    "output": "E5"
   }
  ],
  "tests": [
   {
    "input": "M5 123123123123",
    "output": "U9"
   },
   {
    "input": "G9 3",
    "output": "H9"
   },
   {
    "input": "G9 1",
    "output": "G10"
   },
   {
    "input": "B2 6163",
    "output": "B3"
   },
   {
    "input": "B2 3251616544",
    "output": "A2"
   }
  ],
  "hints": [
   "Columns B, D, F… sit half a cell lower than A, C, E…, so diagonal moves change the row differently in even and odd columns.",
   "Skip any move that leaves columns A–Z or goes below row 1."
  ],
  "solution": "def solve(data):\n    s, m = data.split()\n    col = ord(s[0]) - ord(\"A\"); row = int(s[1:])\n    for mv in m:\n        lower = col % 2 == 1          # B, D, ... sit half a cell lower than A, C, ...\n        dc, dr = {\n            \"1\": (0, 1), \"4\": (0, -1),\n            \"2\": (1, 0 if lower else 1), \"3\": (1, -1 if lower else 0),\n            \"6\": (-1, 0 if lower else 1), \"5\": (-1, -1 if lower else 0),\n        }[mv]\n        nc, nr = col + dc, row + dr\n        if 0 <= nc < 26 and nr >= 1:\n            col, row = nc, nr\n    return f\"{chr(ord('A') + col)}{row}\"\n"
 },
 {
  "id": "fifteen-puzzle-2017",
  "title": "Fifteen Puzzle",
  "contest": "2017-2018 · Finals #4",
  "difficulty": "Easy",
  "tags": [
   "Grid",
   "Simulation"
  ],
  "func": "solve",
  "description": "<div class=\"site-io\"><b>On this site</b> you write <code>solve(data)</code> for one test case at a time.<br><b>data</b>: one line: the empty location and the moves.<br><b>return</b>: the final empty location.</div><p>The “Fifteen Puzzle” is a sliding puzzle that consists of\na frame of numbered square tiles in random order with one empty\nspace. The object of the puzzle is to place the tiles in order by making\nsliding moves that use the empty space. </p><p><img src=\"img/607b19e3ad215-1618680291.JPG\" style=\"max-width:100%;height:auto;background:#fff\"/></p><p>In this problem you’ll use a 4x4 grid. The grid will start with one cell\nempty (we’ll tell you which one) and the other cells will be filled with\ntiles numbered 1 through 15, starting in the upper left corner. Adjacent\ntiles can move to the empty space. The diagram at the left below\nshows the number of each cell in the grid. The second diagram shows an initial configuration of\nthe puzzle with space 7 empty. The third diagram shows moving the 10 tile up. The last\ndiagram shows moving the 9 tile over to the empty space left by the 10 tile.</p><p><img src=\"img/607b19efd28cf-1618680303.JPG\" style=\"max-width:100%;height:auto;background:#fff\"/></p><p>INPUT: There will be 10 lines of input. Each line will contain the initial location of the empty\nspace, following by a string containing the moves. The moves are R, L, A, or B, representing\nmoving the tile to the Right of, Left of, Above or Below the empty space. In the first line of\nsample data, the empty space is at location 7, and then the tile below that (that is, tile 10) is\nmoved up, and the tile to the left of the empty space (that is, tile 9) is moved to the right.\n</p><p>OUTPUT: For each input line, print the final location of the empty space. </p>",
  "starter": "def solve(data: str):\n    # data: one line: the empty location and the moves\n    # return: the final empty location\n    return \"\"\n",
  "samples": [
   {
    "input": "7 BL",
    "output": "10"
   },
   {
    "input": "7 BLARBLAR",
    "output": "7"
   },
   {
    "input": "7 BBLLAA",
    "output": "5"
   },
   {
    "input": "10 RRAALLBB",
    "output": "10"
   },
   {
    "input": "1 RRBRAL",
    "output": "3"
   }
  ],
  "tests": [
   {
    "input": "10 LBRA",
    "output": "10"
   },
   {
    "input": "2 RRBLLAL",
    "output": "1"
   },
   {
    "input": "8 BBLLAALBAR",
    "output": "6"
   },
   {
    "input": "16 ALALALBRBRBR",
    "output": "16"
   },
   {
    "input": "4 LBLBLBRRRAAA",
    "output": "4"
   }
  ],
  "hints": [
   "Moving the tile to the Right of the empty space moves the empty space right.",
   "Track the empty space as (row, col) on a 4 × 4 grid."
  ],
  "solution": "def solve(data):\n    e, moves = data.split()\n    r, c = divmod(int(e) - 1, 4)\n    d = {\"R\": (0, 1), \"L\": (0, -1), \"A\": (-1, 0), \"B\": (1, 0)}\n    for mv in moves:\n        nr, nc = r + d[mv][0], c + d[mv][1]\n        if 0 <= nr < 4 and 0 <= nc < 4:\n            r, c = nr, nc\n    return r * 4 + c + 1\n"
 },
 {
  "id": "look-and-say-2017",
  "title": "Look and Say",
  "contest": "2017-2018 · Finals #5",
  "difficulty": "Easy",
  "tags": [
   "String"
  ],
  "func": "solve",
  "description": "<div class=\"site-io\"><b>On this site</b> you write <code>solve(data)</code> for one test case at a time.<br><b>data</b>: one line: m n p.<br><b>return</b>: digits n through n+p of the m-th term.</div><p>From Wikipedia: In mathematics, the look-and-say sequence is the sequence of\nintegers beginning as follows:\n</p><p>1, 11, 21, 1211, 111221, 312211, 13112221, 1113213211, . . .</p><p>To generate a member of the sequence from the previous member, read off the digits of the\nprevious member, counting the number of digits in groups of the same digit. For example: </p><p>• 1 is read off as \"one 1\" or 11.\n</p><p>• 11 is read off as \"two 1s\" or 21.\n</p><p>• 21 is read off as \"one 2, then one 1\" or 1211.\n</p><p>• 1211 is read off as \"one 1, one 2, then two 1s\" or 111221.\n</p><p>• 111221 is read off as \"three 1s, two 2s, then one 1\" or 312211. </p><p><b>INPUT</b>: There will be 10 lines of input. Each line will contain 3 integers: m, n, and p. </p><p><b>OUTPUT</b>: : For each line of input, find the <span>m^(th)</span><span><i><span>m<sup>th</sup></span></i></span>term and print the string of digits starting with the <span>n^(th)</span><span>n<sup>th</sup></span> digit and continuing through the <span>(n+p)<sup>th</sup></span> digit.</p>",
  "starter": "def solve(data: str):\n    # data: one line: m n p\n    # return: digits n through n+p of the m-th term\n    return \"\"\n",
  "samples": [
   {
    "input": "2 2 0",
    "output": "1"
   },
   {
    "input": "3 1 1",
    "output": "21"
   },
   {
    "input": "4 2 2",
    "output": "211"
   },
   {
    "input": "5 4 2",
    "output": "221"
   },
   {
    "input": "6 1 2",
    "output": "312"
   }
  ],
  "tests": [
   {
    "input": "7 2 4",
    "output": "31122"
   },
   {
    "input": "8 4 4",
    "output": "32132"
   },
   {
    "input": "9 7 3",
    "output": "1113"
   },
   {
    "input": "10 10 5",
    "output": "231131"
   },
   {
    "input": "11 15 6",
    "output": "1321132"
   }
  ],
  "hints": [
   "Build terms with a loop over runs of equal digits (itertools.groupby works well).",
   "Slice term[n-1 : n+p]."
  ],
  "solution": "import re\n\n\ndef solve(data):\n    m, n, p = map(int, data.split())\n    s = \"1\"\n    for _ in range(m - 1):\n        s = \"\".join(str(len(g.group())) + g.group()[0] for g in re.finditer(r\"(\\d)\\1*\", s))\n    return s[n - 1:n + p]\n"
 },
 {
  "id": "agram-2016",
  "title": "Agram",
  "contest": "2016-2017 · Contest #1",
  "difficulty": "Easy",
  "tags": [
   "Cards",
   "Greedy"
  ],
  "func": "solve",
  "description": "<div class=\"site-io\"><b>On this site</b> you write <code>solve(data)</code> for one test case at a time.<br><b>data</b>: one line: the lead card then the dealer's 5 cards, separated by commas.<br><b>return</b>: the card the dealer plays.</div><span style=\"white-space: pre-wrap;\">PROBLEM:  Agram is a card game for 2 players, using the cards from a standard 52-card pack. \n\nThe dealer deals five cards to each player.The opponent player leads any card, playing it face up in the middle of the playing area.\n\nFor this program the following strategy will be used to determine which card the dealer will play:\n\nThe dealer must play a card of the same suit if he can.  \nHe plays the lowest card in that suit that is of a higher rank than the card the opponent played.\nIf he does not have such a card, he plays his lowest card in that suit.  \nIf he does not have a card in that suit, he plays the lowest ranking card regardless of suit. \nIf there is a tie, he plays the card in the following order: clubs, diamonds, hearts and spades.\n\nINPUT:  There will be 5 lines of input.  Each line will contain the opponent’s lead card and the 5 cards held by the dealer.  All cards will be represented by 2-character strings in value-suit order.  AH represents the ace of hearts.  K, Q and J and T will be used for king, queen, jack and 10 respectively.  Note that the ace in this game has the lowest rank.\n\nOUTPUT:  For each input line print the card the dealer must play according to the strategy listed above.  \n</span>",
  "starter": "def solve(data: str):\n    # data: one line: the lead card then the dealer's 5 cards, separated by commas\n    # return: the card the dealer plays\n    return \"\"\n",
  "samples": [
   {
    "input": "5D,2D,6H,9D,TD,6H",
    "output": "9D"
   },
   {
    "input": "TC,AC,KC,QH,JS,TD",
    "output": "KC"
   },
   {
    "input": "3D,4H,5C,6S,2D,7H",
    "output": "2D"
   },
   {
    "input": "KS,TH,QC,3D,9H,3H",
    "output": "3D"
   },
   {
    "input": "AC,AD,KH,AS,KS,QS",
    "output": "AD"
   }
  ],
  "tests": [
   {
    "input": "2H,3S,4D,AH,9H,AC",
    "output": "9H"
   },
   {
    "input": "7D,3D,8H,5S,KC,AD",
    "output": "AD"
   },
   {
    "input": "TS,AH,AC,AD,JC,QH",
    "output": "AC"
   },
   {
    "input": "8C,3D,4H,9S,TD,QS",
    "output": "3D"
   },
   {
    "input": "AS,KD,TC,5H,5D,6C",
    "output": "5D"
   }
  ],
  "hints": [
   "Ace is lowest. Break ties by suit order C, D, H, S.",
   "Same suit available → the lowest card above the lead, else the lowest of that suit; otherwise the lowest card overall."
  ],
  "solution": "AG_RANK = {\"A\": 1, \"T\": 10, \"J\": 11, \"Q\": 12, \"K\": 13, **{str(i): i for i in range(2, 10)}}\nSUIT_ORDER = \"CDHS\"\n\n\ndef solve(data):\n    cards = [c.strip() for c in data.split(\",\")]\n    lead, hand = cards[0], cards[1:]\n    key = lambda c: (AG_RANK[c[0]], SUIT_ORDER.index(c[1]))\n    same = [c for c in hand if c[1] == lead[1]]\n    if same:\n        higher = [c for c in same if AG_RANK[c[0]] > AG_RANK[lead[0]]]\n        return min(higher or same, key=key)\n    return min(hand, key=key)\n"
 },
 {
  "id": "ascending-2016",
  "title": "Ascending",
  "contest": "2016-2017 · Contest #2",
  "difficulty": "Medium",
  "tags": [
   "String",
   "Greedy"
  ],
  "func": "solve",
  "description": "<div class=\"site-io\"><b>On this site</b> you write <code>solve(data)</code> for one test case at a time.<br><b>data</b>: one line: a string of digits.<br><b>return</b>: the sequence separated by single spaces.</div><p>PROBLEM: This program requires you to take a string of digits and form a sequence of\nnumbers from that string. The numbers in the sequence are in increasing order and they are\nformed as follows: The first digit of the input string, called it d, indicates that the first number in\nthe sequence is d digits long and comes from the following d digits in the input string. Each of\nthe subsequent numbers in the output sequence must have the least value possible while still\nbeing greater than the number before it. These digits will come from the end of the input string,\ntaking digits from right to left in the order that they appear.</p><p>Consider the input string 1314159265. The first digit, a 1, indicates that the first integer in the\nsequence will be one digit in length; it always come from the left side of the string. Thus, the 3\nis the first number in the sequence. The next numbers in the sequence come from the right side\nof the input string (i.e., consider the digits 5, 6, 2, 9, 5, 1, 4, and 1, in that order. The 5 is added\nbecause it is larger than the 3. Next, the 6 is added. The next digit is a 2 but it is not larger than\n6, so it is combined with the next digit, a 9, to form the number 29. The number 29 is larger than\n6, so 29 is added to the output sequence. Next, 51 is added to the output sequence. The\nremaining digits combine to form 41, but it is not added to the output sequence because it is not\nlarger than 51. Thus, the output sequence from 1314159265 is 3, 5, 6, 29, and 51, in that order. </p><p>INPUT: There will be 5 lines of input. Each will contain a string of digits. Its length will be at\nleast 2 and no more than 20.\n</p><p>OUTPUT: The numbers in the sequence formed as described above, separated by a single space.\nA number can’t start with a leading 0. </p>",
  "starter": "def solve(data: str):\n    # data: one line: a string of digits\n    # return: the sequence separated by single spaces\n    return \"\"\n",
  "samples": [
   {
    "input": "1314159265",
    "output": "3 5 6 29 51"
   },
   {
    "input": "11223344",
    "output": "1 4 43 322"
   },
   {
    "input": "225897257",
    "output": "25 75 279"
   },
   {
    "input": "412342987656784352",
    "output": "1234 2534 8765 67892"
   },
   {
    "input": "33984567176534321",
    "output": "398 1234 3567 17654"
   }
  ],
  "tests": [
   {
    "input": "111235813213455",
    "output": "1 5 54 312 318 532"
   },
   {
    "input": "219782017",
    "output": "19 71 287"
   },
   {
    "input": "420165102",
    "output": "2016"
   },
   {
    "input": "26625122455675318505",
    "output": "66 505 813 5765 54221"
   },
   {
    "input": "364311",
    "output": "643"
   }
  ],
  "hints": [
   "Take the first number from the left, then read the remaining digits from the right end.",
   "Keep adding digits to the current number until it is larger than the previous one. Skip a 0 that would start a number."
  ],
  "solution": "def solve(data):\n    s = data.strip()\n    d = int(s[0])\n    seq = [int(s[1:1 + d])]\n    rest = s[1 + d:][::-1]\n    cur = \"\"\n    for ch in rest:\n        if not cur and ch == \"0\":      # a number can't start with 0: skip the digit\n            continue\n        cur += ch\n        if int(cur) > seq[-1]:\n            seq.append(int(cur)); cur = \"\"\n    return \" \".join(map(str, seq))\n"
 },
 {
  "id": "lights-out-2016",
  "title": "Lights Out",
  "contest": "2016-2017 · Contest #3",
  "difficulty": "Easy",
  "tags": [
   "Grid"
  ],
  "func": "solve",
  "description": "<div class=\"site-io\"><b>On this site</b> you write <code>solve(data)</code> for one test case at a time.<br><b>data</b>: one line: r, the r row strings, then the tile to press, separated by commas.<br><b>return</b>: the number of tiles that are on.</div><span style=\"white-space: pre-wrap;\"><b>PROBLEM:</b> Lights Out is a board game in which tiles can be either turned on or turned off. When a tile is pressed, then that tile along with all the horizontally and vertically adjacent tiles and those adjacent to the original adjacent tiles (again, just horizontally and vertically) are inverted. The starting board is an 8x8 grid and all tiles are off.<br/>In the board on the left below, 4 tiles have been turned on; they are indicated by gray squares. In the middle diagram, we’re getting ready to press the tile marked with an x (at row 4, column 3). The adjacent tiles are labeled with an a, and those adjacent to the a tiles are labeled with a b. The board at the right shows the board after the x tile is pressed.<br/><img src=\"img/63a3152c4ebcb-1671632172.JPG\" style=\"max-width:100%;height:auto;background:#fff\"/><br/>In this problem, you will be given a configuration of the board and a tile to be pressed. Your job is to report the number of tiles that are in the on state after the tile is pressed.<br/><b>INPUT:</b> There will be 5 lines of input. Each line will contain an integer r indicating the number of rows that have tiles turned on. That will be followed by r strings specifying the row and the columns on that row where tiles are on. Finally, there will be a 2 character string indicating which tile to press. Sample Input #1 shows the input and output for the figures above.<br/><b>OUTPUT:</b> For each input line, print the number of tiles that are on in the on state after the tile has been pressed.\n</span>",
  "starter": "def solve(data: str):\n    # data: one line: r, the r row strings, then the tile to press, separated by commas\n    # return: the number of tiles that are on\n    return \"\"\n",
  "samples": [
   {
    "input": "2, 434, 523, 43",
    "output": "9"
   },
   {
    "input": "1, 58, 58",
    "output": "8"
   },
   {
    "input": "1, 58, 57",
    "output": "11"
   },
   {
    "input": "1, 518, 51",
    "output": "9"
   },
   {
    "input": "3, 32, 44, 56, 54",
    "output": "12"
   }
  ],
  "tests": [
   {
    "input": "1, 11, 22",
    "output": "10"
   },
   {
    "input": "3, 223, 323, 423, 33",
    "output": "7"
   },
   {
    "input": "3, 524, 63, 724, 53",
    "output": "12"
   },
   {
    "input": "4, 2345, 34, 54, 6345, 11",
    "output": "14"
   },
   {
    "input": "4, 118, 435, 635, 818, 54",
    "output": "13"
   }
  ],
  "hints": [
   "A row string like 434 means row 4, columns 3 and 4.",
   "Pressing inverts every tile within Manhattan distance 2 of the pressed tile."
  ],
  "solution": "def solve(data):\n    t = [x.strip() for x in data.split(\",\")]\n    r = int(t[0])\n    on = set()\n    for spec in t[1:1 + r]:\n        row = int(spec[0])\n        for ch in spec[1:]:\n            on.add((row, int(ch)))\n    pr, pc = int(t[1 + r][0]), int(t[1 + r][1])\n    for i in range(1, 9):\n        for j in range(1, 9):\n            if abs(i - pr) + abs(j - pc) <= 2:\n                on ^= {(i, j)}\n    return len(on)\n"
 },
 {
  "id": "skyscraper-2016",
  "title": "Skyscraper",
  "contest": "2016-2017 · Contest #4",
  "difficulty": "Easy",
  "tags": [
   "Brute Force",
   "Permutations"
  ],
  "func": "solve",
  "description": "<div class=\"site-io\"><b>On this site</b> you write <code>solve(data)</code> for one test case at a time.<br><b>data</b>: one line: the left and right clues, separated by a comma.<br><b>return</b>: the number of arrangements.</div><span style=\"white-space: pre-wrap;\"><b>PROBLEM:</b> Descended from other Latin square puzzle types, Skyscrapers is a Japanese creation. It received its first broad exposure at the 1st World Puzzle Championship in NYC in 1992 when publisher Sekai Bunka-sha presented a 20 page English edition of their Puzzler magazine to the competitors. In the USA it has been enhanced by Kevin Stone.<br/>This program will use just one row as shown below. The object is to place a skyscraper in each square, with a height from 1 to 5, so that no two skyscrapers in the row have the same height. In addition, the number of visible skyscrapers, as viewed from the direction of each clue, is equal to the value of the clue.<br/><img src=\"img/63a31742de309-1671632706.JPG\" style=\"max-width:100%;height:auto;background:#fff\"/><br/>In the example above, looking up from the left 4 skyscrapers are visible: #2, #3, #4 and #5. #1 is blocked by #3. Looking up from the right only one skyscraper is visible. #5 blocks all the others. Therefore the clue on the left would be 4 and the clue on the right would be 1.<br/><b>INPUT:</b> There will be five lines of input. Each line will contain the left and right clue numbers.<br/><b>OUTPUT:</b> For each input line print the number of different arrangements of heights 1 through 5 that can have those clue numbers.</span>",
  "starter": "def solve(data: str):\n    # data: one line: the left and right clues, separated by a comma\n    # return: the number of arrangements\n    return \"\"\n",
  "samples": [
   {
    "input": "1,2",
    "output": "6"
   },
   {
    "input": "1,5",
    "output": "1"
   },
   {
    "input": "2,1",
    "output": "6"
   },
   {
    "input": "2,4",
    "output": "4"
   },
   {
    "input": "3,5",
    "output": "0"
   }
  ],
  "tests": [
   {
    "input": "4,2",
    "output": "4"
   },
   {
    "input": "4,3",
    "output": "0"
   },
   {
    "input": "5,1",
    "output": "1"
   },
   {
    "input": "2,2",
    "output": "22"
   },
   {
    "input": "1,3",
    "output": "11"
   }
  ],
  "hints": [
   "There are only 5! = 120 arrangements — try them all with itertools.permutations.",
   "A building is visible if it is taller than every building before it."
  ],
  "solution": "from itertools import permutations\n\n\ndef solve(data):\n    a, b = [int(x) for x in data.split(\",\")]\n    def vis(seq):\n        m = 0; v = 0\n        for h in seq:\n            if h > m: v += 1; m = h\n        return v\n    return sum(1 for p in permutations(range(1, 6)) if vis(p) == a and vis(p[::-1]) == b)\n"
 },
 {
  "id": "numbers-2016",
  "title": "Numbers",
  "contest": "2016-2017 · Finals #1",
  "difficulty": "Medium",
  "tags": [
   "Permutations",
   "Sorting"
  ],
  "func": "solve",
  "description": "<div class=\"site-io\"><b>On this site</b> you write <code>solve(data)</code> for one test case at a time.<br><b>data</b>: one line: the number and k, separated by a comma.<br><b>return</b>: the 5 answers (a list, or one per line).</div><p>Given a large number, find the value when its digits change places to produce the\nfollowing: </p><p>1. The smallest possible number.\n</p><p>2. The largest possible number.\n</p><p>3. The 50th largest possible number.\n</p><p>4. The k\nth smallest possible number. You’ll be given the value of k.\n</p><p>5. The number closest to the mean of the first two answers above. By “closest”, use the\nabsolute value. </p><p>       For example, 7 is closer to 10 than 14 is. </p><p>INPUT: One large integer (fewer than 18 digits), followed by k, a positive integer.\n</p><p>OUTPUT: Print the 5 numbers as listed above. Do not print any leading 0<span><sub>s</sub></span>. </p>",
  "starter": "def solve(data: str):\n    # data: one line: the number and k, separated by a comma\n    # return: the 5 answers (a list, or one per line)\n    return \"\"\n",
  "samples": [
   {
    "input": "20162017, 127",
    "output": "112267\n76221100\n76102201\n612271\n27621100"
   }
  ],
  "tests": [
   {
    "input": "310320380, 841",
    "output": "123338\n833321000\n833103020\n10023338\n383321000"
   }
  ],
  "hints": [
   "Generate all distinct rearrangements as integers (a set removes duplicates and leading zeros vanish in int()).",
   "Sort them; then smallest = [0], largest = [-1], 50th largest = [-50], k-th smallest = [k-1]."
  ],
  "solution": "from itertools import permutations\n\n\ndef solve(data):\n    num, k = [x.strip() for x in data.split(\",\")]\n    k = int(k)\n    perms = sorted(set(int(\"\".join(p)) for p in permutations(num)))\n    smallest, largest = perms[0], perms[-1]\n    mean = (smallest + largest) / 2\n    closest = min(perms, key=lambda x: (abs(x - mean), x))\n    return \"\\n\".join(map(str, [smallest, largest, perms[-50], perms[k - 1], closest]))\n"
 },
 {
  "id": "panels-2016",
  "title": "Panels",
  "contest": "2016-2017 · Finals #2",
  "difficulty": "Medium",
  "tags": [
   "Geometry",
   "Math"
  ],
  "func": "solve",
  "description": "<div class=\"site-io\"><b>On this site</b> you write <code>solve(data)</code> for one test case at a time.<br><b>data</b>: one line: wall width, wall height, panel width, panel height.<br><b>return</b>: the uncovered area written like the official output: <code>6</code>, <code>8.5</code>, <code>42.75</code>.</div><p>ACSL is in the process of putting decorative, padded, rectangular panels on the\nwalls in its headquarters. Our interior designer has decided that all panels will be the same size\nand will be affixed according to the following algorithm: </p><p>Place the first panel at the left edge of the wall, with its vertical midpoint at the vertical\nmidpoint of the wall. Continue placing panels to the right in the same row, until no more\npanels can fit. (That is, you cannot split a panel!) For example, if the wall is 4.25 meters\nwide and 6 meters high, the first row of 1-by-1 square-meter panels will consist of 8\npanels, starting at 3.5 meters off the floor.\n</p><p>Next, add rows of panels above the initial row, offset each row horizontally to the right\nby 50% of the width of one panel from the start of the previous row. Continue until no\nmore rows can be added. And finally, add rows below the initial row, offset each by 25%\nof the width of one panel from the start of the previous row. Continue until no more rows\ncan be added. </p><p>Here’s what a 4.25-by-6 room would look like with panels that are 1-by-1: </p><p><img src=\"img/607b16bf934ec-1618679487.JPG\" style=\"max-width:100%;height:auto;background:#fff\"/></p><p>The wall is 4.25 x 6 = 25.5 square meters. The panels take up 17.0 square meters, leaving 8.5\nsquare meters uncovered.\n</p><p>INPUT: There will be 5 lines of input. Each line will contain four numbers representing the\nwidth and height of the wall, and then the width and height of the panel to use.\n</p><p>OUTPUT: For each input, print the number of square meters on the wall not covered by panels.\nYour answers must match our official answers to within one-tenth of a square meter. </p>",
  "starter": "def solve(data: str):\n    # data: one line: wall width, wall height, panel width, panel height\n    # return: the uncovered area written like the official output: 6, 8.5, 42.75\n    return \"\"\n",
  "samples": [
   {
    "input": "4.25, 6, 1, 1",
    "output": "8.5"
   },
   {
    "input": "8.6, 4, 1, 1",
    "output": "10.4"
   },
   {
    "input": "16, 8, 0.25, 0.75",
    "output": "21.875"
   },
   {
    "input": "4, 3, 3, 2",
    "output": "6"
   },
   {
    "input": "7.8, 5.6, 0.5, 0.75",
    "output": "5.43"
   }
  ],
  "tests": [
   {
    "input": "12, 10, 4, 3",
    "output": "36"
   },
   {
    "input": "110, 104, 4, 12",
    "output": "2512"
   },
   {
    "input": "6.5, 8.1, 1.2, 1.6",
    "output": "10.41"
   },
   {
    "input": "152, 93 , 8, 6",
    "output": "1704"
   },
   {
    "input": "7.9, 5.6, 0.5, 0.75",
    "output": "5.615"
   }
  ],
  "hints": [
   "The first row is centred vertically; count whole panels that fit after each row's offset.",
   "Offsets add up: rows above shift 0.5 panel further each row, rows below 0.25 panel further each row."
  ],
  "solution": "import math\n\n\ndef solve(data):\n    W, H, w, h = [float(x) for x in data.split(\",\")]\n    def row_count(offset):\n        return int(math.floor((W - offset) / w + 1e-9)) if offset <= W else 0\n    count = 0\n    bottom = H / 2 - h / 2\n    count += row_count(0)\n    # rows above, offset 50% more each time\n    k = 1\n    while bottom + (k + 1) * h <= H + 1e-9:\n        off = 0.5 * w * k        # cumulative offset\n        count += row_count(off); k += 1\n    k = 1\n    while bottom - k * h >= -1e-9:\n        off = 0.25 * w * k\n        count += row_count(off); k += 1\n    area = round(W * H - count * w * h, 4)\n    return int(area) if area == int(area) else area\n"
 },
 {
  "id": "puzzle-2016",
  "title": "Puzzle",
  "contest": "2016-2017 · Finals #3",
  "difficulty": "Hard",
  "tags": [
   "Grid",
   "Simulation"
  ],
  "func": "solve",
  "description": "<div class=\"site-io\"><b>On this site</b> you write <code>solve(data)</code> for one test case at a time.<br><b>data</b>: 3 lines: the 10 pieces; the board width and height; the board number 1–10 (L pieces are allowed from board 6 on).<br><b>return</b>: the pieces used, separated by <code>, </code>, or <code>NONE</code>.</div><p>Given a rectangular puzzle board and 10 puzzle pieces, determine which pieces\nwill fill the puzzle grid. Pieces are shaped as either a rectangle or the letter “L.” </p><p>Use the following rules in order to fill the puzzle board:\n</p><p>1. Pieces must be placed in the board from large to small. If multiple pieces have the\nsame area, use the one with the largest width first.\n</p><p>2. The first puzzle piece is placed in the lower left hand corner of the grid. The\nfollowing pieces are placed in the leftmost cell of the bottommost row where it will\nfit.\n</p><p>3. Continue to place pieces in the grid using the rules above until the grid is filled or no\nmore pieces will fit. </p><p>Print the pieces in the order they fit into the board; if the board cannot be completely filled, print\n“NONE”. Pieces cannot be rotated or flipped in any way. The largest puzzle board will be 9x9.\n</p><p>Rectangular pieces are described by 2-character strings, the width followed by height. The “L”\npieces are described by 3-character strings: width, height of the vertical part, the width of the\nvertical part; the base of the “L” has a height of 1. </p><p>INPUT: There will be 11 lines of input. The first line will contain the 10 puzzle pieces: 2-\ncharacter or 3-character numeric strings. The remaining 10 lines will each contain 2 integers,\nrepresenting the width and height, respectively, of the puzzle board. Use only rectangular pieces\nfor the first 5 boards; the last 5 boards can use the “L” shaped puzzle pieces.\n</p><p>OUTPUT: Print the pieces used to fill the puzzle board in the order they were used. If the board\ncan’t be filled, print NONE. </p><p><img src=\"img/607b16f77af42-1618679543.JPG\" style=\"max-width:100%;height:auto;background:#fff\"/></p><div class=\"site-notes\"><b>Notes about the data</b><ul><li>The official input <code>23 43</code> was missing a comma, and the answer column was shifted by one row; both are fixed here. The 10th board is missing from the official data.</li></ul></div>",
  "starter": "def solve(data: str):\n    # data: 3 lines: the 10 pieces; the board width and height; the board number 1–10 (L pieces are allowed from board 6 on)\n    # return: the pieces used, separated by , , or NONE\n    return \"\"\n",
  "samples": [
   {
    "input": "12, 22, 32, 23, 43, 31, 44, 33, 443, 11\n7, 4\n1",
    "output": "44, 33, 31"
   },
   {
    "input": "12, 22, 32, 23, 43, 31, 44, 33, 443, 11\n6, 3\n2",
    "output": "43, 23"
   },
   {
    "input": "12, 22, 32, 23, 43, 31, 44, 33, 443, 11\n3, 2\n3",
    "output": "22, 12"
   },
   {
    "input": "12, 22, 32, 23, 43, 31, 44, 33, 443, 11\n3, 5\n4",
    "output": "33, 32"
   },
   {
    "input": "12, 22, 32, 23, 43, 31, 44, 33, 443, 11\n2, 2\n5",
    "output": "NONE"
   }
  ],
  "tests": [
   {
    "input": "12, 22, 32, 23, 43, 31, 44, 33, 443, 11\n4, 4\n6",
    "output": "443, 12, 11"
   },
   {
    "input": "12, 22, 32, 23, 43, 31, 44, 33, 443, 11\n3, 3\n7",
    "output": "32, 31"
   },
   {
    "input": "12, 22, 32, 23, 43, 31, 44, 33, 443, 11\n5, 3\n8",
    "output": "43, 12, 11"
   },
   {
    "input": "12, 22, 32, 23, 43, 31, 44, 33, 443, 11\n6, 2\n9",
    "output": "32, 22, 12"
   }
  ],
  "hints": [
   "Turn every piece into a list of cells relative to its bottom-left cell. An L piece whv is a 1-high base of width w plus a v-wide column, h tall in total.",
   "Sort by area (largest first), then by width. Fill the lowest, leftmost empty cell with the first unused piece that fits.",
   "The official answers never fill a board with a single piece of exactly the board's size."
  ],
  "solution": "def _puzzle_cells(p):\n    w, h = int(p[0]), int(p[1])\n    if len(p) == 2:\n        return [(x, y) for x in range(w) for y in range(h)]\n    v = int(p[2])                       # L: base of width w and height 1, vertical part v wide, h tall in total\n    return [(x, 0) for x in range(w)] + [(x, y) for x in range(v) for y in range(1, h)]\n\n\ndef solve(data):\n    lines = [l.strip() for l in data.strip().splitlines()]\n    pieces = [p.strip() for p in lines[0].split(\",\")]\n    W, H = [int(x) for x in lines[1].split(\",\")]\n    board_no = int(lines[2])\n    ps = [p for p in pieces if board_no > 5 or len(p) == 2]\n    ps = [p for p in ps if not (len(p) == 2 and int(p[0]) == W and int(p[1]) == H)]  # one piece alone never counts\n    ps.sort(key=lambda p: (-len(_puzzle_cells(p)), -int(p[0])))\n    filled, used = set(), []\n    while len(filled) < W * H:\n        y0, x0 = min((y, x) for y in range(H) for x in range(W) if (x, y) not in filled)\n        for p in ps:\n            if p in used:\n                continue\n            cs = [(x0 + a, y0 + b) for a, b in _puzzle_cells(p)]\n            if all(0 <= x < W and 0 <= y < H and (x, y) not in filled for x, y in cs):\n                filled |= set(cs); used.append(p); break\n        else:\n            return \"NONE\"\n    return \", \".join(used)\n"
 },
 {
  "id": "components-2016",
  "title": "Components",
  "contest": "2016-2017 · Finals #4",
  "difficulty": "Medium",
  "tags": [
   "Graph",
   "Bits"
  ],
  "func": "solve",
  "description": "<div class=\"site-io\"><b>On this site</b> you write <code>solve(data)</code> for one test case at a time.<br><b>data</b>: one line: N and the hex string, separated by a comma.<br><b>return</b>: the number of components and the vertices with A, e.g. <code>3 ABE</code>.</div><p>Given an undirected graph, find the number of connected components. For\nexample, the graph below with 6 vertices and 3 edges has 3 connected components (the\nconnected components are {A, B, E}, {C, D}, and {F}): </p><p><img src=\"img/607b178f80d07-1618679695.JPG\" style=\"max-width:100%;height:auto;background:#fff\"/></p><p>Recall from the Graph Theory category that a connected component in a undirected graph is a set\nof vertices such that there a path from every vertex to every other vertex\n</p><p>INPUT: Ten undirected graphs. The input for graph will be N, the number of vertices, followed\nby a hexstring that encodes the edges in the graph. N will be less than 25. </p><p>The encoding is straightforward: convert the string into a bitstring and then look at the bits,\nstarting at the left. The bits indicate edges. The leftmost N-1 bits are the edges from the vertex A\nto the N-1 other vertices; the next N-2 bits are the edges from the vertex B to the next N-2\nvertices; and so on, until you are looking at the N-1st vertex. There might be some unused bits in\nthe bitstring; that’s OK… just ignore them. </p><p>For example, consider the graph at the right with 4 vertices encoded by the\nhexstring 2D. The hexstring 2D is 0010 1101, in binary. The first 3 bits\n(001) indicates that there are no edges between vertex A or B, but there is\nan edge between A and D. The next 2 bits (01) says that that there is no\nedge between B and C, but there is an edge between B and D. The next bit\n(1) indicates an edge between C and D The last two bits (01) are ignored. </p><p><img src=\"img/607b187531080-1618679925.JPG\" style=\"max-width:100%;height:auto;background:#fff\"/></p><p>OUTPUT: For each input graph, print the number of connected components and also the\nvertices in the component containing the vertex A. The vertices must be listed in alphabetical\norder. </p><div class=\"site-notes\"><b>Notes about the data</b><ul><li>The official answer for <code>11, C028100C200449</code> was <code>2 ABDEFGHI</code>, but its first bits give a direct edge A–C, so C (and J) must be in A's component. Corrected to <code>2 ABCDEFGHIJ</code>.</li></ul></div>",
  "starter": "def solve(data: str):\n    # data: one line: N and the hex string, separated by a comma\n    # return: the number of components and the vertices with A, e.g. 3 ABE\n    return \"\"\n",
  "samples": [
   {
    "input": "6, 9040",
    "output": "3 ABE"
   },
   {
    "input": "4, 2D",
    "output": "1 ABCD"
   },
   {
    "input": "4, 24",
    "output": "2 ACD"
   },
   {
    "input": "4, 30",
    "output": "2 AD"
   },
   {
    "input": "5, 321",
    "output": "2 ABDE"
   }
  ],
  "tests": [
   {
    "input": "5, 312",
    "output": "2 ACDE"
   },
   {
    "input": "6, 2021",
    "output": "4 AD"
   },
   {
    "input": "6, 804E",
    "output": "2 AB"
   },
   {
    "input": "11, C028100C200449",
    "output": "2 ABCDEFGHIJ"
   },
   {
    "input": "16, 8000080060204010420108801208E0",
    "output": "1 ABCDEFGHIJKLMNOP"
   }
  ],
  "hints": [
   "Expand the hex string to bits; read them in the order A–B, A–C, …, B–C, …",
   "Union-find or a BFS from A gives the components."
  ],
  "solution": "def solve(data):\n    n, h = [x.strip() for x in data.split(\",\")]\n    n = int(n)\n    bits = \"\".join(bin(int(ch, 16))[2:].zfill(4) for ch in h)\n    parent = list(range(n))\n    def find(x):\n        while parent[x] != x:\n            parent[x] = parent[parent[x]]; x = parent[x]\n        return x\n    k = 0\n    for i in range(n):\n        for j in range(i + 1, n):\n            if k < len(bits) and bits[k] == \"1\":\n                parent[find(i)] = find(j)\n            k += 1\n    comps = {find(i) for i in range(n)}\n    a = \"\".join(chr(65 + i) for i in range(n) if find(i) == find(0))\n    return f\"{len(comps)} {a}\"\n"
 },
 {
  "id": "ascending-again-2016",
  "title": "Ascending Again",
  "contest": "2016-2017 · Finals #5",
  "difficulty": "Hard",
  "tags": [
   "Greedy",
   "Combinatorics"
  ],
  "func": "solve",
  "description": "<div class=\"site-io\"><b>On this site</b> you write <code>solve(data)</code> for one test case at a time.<br><b>data</b>: one line: a string of digits.<br><b>return</b>: the sequence separated by single spaces.</div><p>Similar to Contest #2, this program requires you to take a string of digits and print\nout an increasing sequence of positive integers separated by a single space. The rules for\ncomputing the sequence of numbers is, however, a bit different, as we’ll describe in a moment. </p><p>INPUT: There will be 10 lines of input. Each line will contain a string of digits. The length of\nthe string will be between 2 and 128 inclusive.\n</p><p>\nOUTPUT: Each output will be a sequence of ascending positive integers, separated by a single\nspace. The first number in the series is number comprising n digits, where n is the first digit of\nthe input string. That number is not part of the string of digits to use! Numbers to be output are\nformed by selecting digits from the string, using each digit just once, so as the next integer is\nlarger than the previous one. Ignore any leftover digits. Leading zeroes are never part of a\nnumber in the output series. We guarantee that there will always be at least one number in the\noutput sequence.\n</p><p>In Sample Input #1, the first digit, a 2, indicates that the first integer in the output sequence will\nbe 2 digits. The smallest 2-digit number is 12. The 12 is the first number in the sequence. Now\nsearch the remaining digits of the string to find the next largest integer that can be formed from\nthe numbers 575859. The two 5s are combined to form 55. Those 5s can’t be used again. There\nis a third 5 that can be combined with the 7 to form 57, the next number in the sequence. The\nremaining digits 8 and 9 are combined to form 89. The digits are all used. If there are digits left\nthat can’t be combined to add to the ascending sequence, those digits are ignored. </p>",
  "starter": "def solve(data: str):\n    # data: one line: a string of digits\n    # return: the sequence separated by single spaces\n    return \"\"\n",
  "samples": [
   {
    "input": "225758519",
    "output": "12 55 57 89"
   },
   {
    "input": "331415929653589",
    "output": "112 334 555 689"
   },
   {
    "input": "220162017",
    "output": "10 12 20 67"
   },
   {
    "input": "119782017",
    "output": "1 2 7 8 9"
   },
   {
    "input": "3144",
    "output": "144"
   }
  ],
  "tests": [
   {
    "input": "521431081765107510702",
    "output": "10000 11112 23455 67778"
   },
   {
    "input": "3212112111211112",
    "output": "111 112 121 122 211"
   },
   {
    "input": "144",
    "output": "4"
   },
   {
    "input": "41021324354",
    "output": "1012 2334"
   },
   {
    "input": "73201564",
    "output": "1023456"
   }
  ],
  "hints": [
   "Every number has exactly n digits, where n is the first digit; the remaining digits form a pool.",
   "Repeatedly build the smallest n-digit number (no leading 0) from the pool that is larger than the previous one."
  ],
  "solution": "from collections import Counter\n\n\ndef _smallest_greater(pool, L, prev):\n    # smallest L-digit number (no leading zero) from the multiset pool that is > prev\n    best = None\n    def rec(prefix, pool, tight):\n        nonlocal best\n        if best is not None:\n            return\n        if len(prefix) == L:\n            if int(prefix) > prev:\n                best = prefix\n            return\n        for d in \"0123456789\":\n            if pool[d] == 0 or (not prefix and d == \"0\"):\n                continue\n            cand_prefix = prefix + d\n            # prune: max completion must exceed prev\n            rest = pool.copy(); rest[d] -= 1\n            hi = cand_prefix + \"\".join(sorted(rest.elements(), reverse=True))[:L - len(cand_prefix)]\n            if len(hi) < L or int(hi) <= prev:\n                continue\n            rec(cand_prefix, rest, tight)\n            if best is not None:\n                return\n    rec(\"\", pool, True)\n    return best\n\n\ndef solve(data):\n    s = data.strip()\n    n = int(s[0])\n    pool = Counter(s[1:])\n    seq = []\n    prev = -1\n    first = True\n    while True:\n        best = None\n        digits = sorted(pool.elements())\n        lengths = [n]                  # every number in the sequence has n digits\n        for L in lengths:\n            if L > sum(pool.values()):\n                break\n            cand = _smallest_greater(pool, L, prev)\n            if cand is not None:\n                best = cand; break\n        if best is None:\n            break\n        seq.append(best); prev = int(best); first = False\n        pool -= Counter(best)\n    return \" \".join(str(int(x)) for x in seq)\n"
 },
 {
  "id": "chmod-2015",
  "title": "Chmod",
  "contest": "2015-2016 · Contest #1",
  "difficulty": "Easy",
  "tags": [
   "Bits",
   "String"
  ],
  "func": "solve",
  "description": "<div class=\"site-io\"><b>On this site</b> you write <code>solve(data)</code> for one test case at a time.<br><b>data</b>: one line: three octal digits, three binary groups, or three rwx strings, separated by commas.<br><b>return</b>: the other two forms joined with <code> and </code>.</div><p>PROBLEM: CHMOD is a command in the UNIX computer system.  It is the command used for giving users\npermissions to access and change files and directories.  There are 3 classes of users.  They are the owner, the group and\nothers.  The permissions given are:\nread(r), write(w) and execute(x).</p><p>The argument of the CHMOD command is a 3-character octal number (ex.\n526).  When each digit of that number is\nconverted to binary, the binary digits are paired to represent read, write and\nexecute in that order.  526 would convert\nto 101 010 110.  </p><p>The first binary conversion gives the user permissions.  The second gives the group permissions.  The third gives the others permissions.  So here, the owner has read and execute\npermissions and that is represented by r-x. \nThe group has only write permission given by -w-.   The others class has read and write\npermissions as shown by rw-.</p><p>Putting all of the above together CHMOD 526 = 101 010 110 = r-x -w- rw-</p><p>INPUT:  There will be 5 lines of input.  Lines 1 and 2 will each contain 3 octal\ndigits.  Lines 3 and 4 will each contain\nthree 3-digit binary numbers.  Line 5\nwill contain three 3-character stings.</p><p>\n</p><p>OUTPUT:  For each line of input print\nthe other two equivalent forms of the CHMOD result.  Print a space between each grouping as shown\nbelow.</p><div class=\"site-notes\"><b>Notes about the data</b><ul><li>The official answer for <code>3, 4, 6</code> was missing the final <code>-</code> of <code>rw-</code>; corrected.</li></ul></div>",
  "starter": "def solve(data: str):\n    # data: one line: three octal digits, three binary groups, or three rwx strings, separated by commas\n    # return: the other two forms joined with  and \n    return \"\"\n",
  "samples": [
   {
    "input": "5, 2, 6",
    "output": "101 010 110 and r-x -w- rw-"
   },
   {
    "input": "7, 3, 0",
    "output": "111 011 000 and rwx -wx ---"
   },
   {
    "input": "100, 001, 101",
    "output": "415 and r-- --x r-x"
   },
   {
    "input": "010, 011, 100",
    "output": "234 and -w- -wx r--"
   },
   {
    "input": "r-x, rw-, rwx",
    "output": "567 and 101 110 111"
   }
  ],
  "tests": [
   {
    "input": "7, 2, 1",
    "output": "111 010 001 and rwx -w- --x"
   },
   {
    "input": "3, 4, 6",
    "output": "011 100 110 and -wx r-- rw-"
   },
   {
    "input": "101, 001, 111",
    "output": "517 and r-x --x rwx"
   },
   {
    "input": "001, 110, 101",
    "output": "165 and --x rw- r-x"
   },
   {
    "input": "rwx, -w-, r-x",
    "output": "725 and 111 010 101"
   }
  ],
  "hints": [
   "Detect the form: single digits, 0/1 groups, or rwx strings.",
   "Each octal digit is 3 bits; each bit maps to r, w or x (or -)."
  ],
  "solution": "def solve(data):\n    parts = [p.strip() for p in data.split(\",\")]\n    sym = lambda b: \"\".join(ch if bit == \"1\" else \"-\" for ch, bit in zip(\"rwx\", b))\n    if all(len(p) == 1 for p in parts):                       # octal digits\n        bins = [bin(int(p))[2:].zfill(3) for p in parts]\n        return \" \".join(bins) + \" and \" + \" \".join(sym(b) for b in bins)\n    if all(set(p) <= {\"0\", \"1\"} for p in parts):              # binary groups\n        return \"\".join(str(int(p, 2)) for p in parts) + \" and \" + \" \".join(sym(p) for p in parts)\n    bins = [\"\".join(\"0\" if ch == \"-\" else \"1\" for ch in p) for p in parts]   # rwx strings\n    return \"\".join(str(int(b, 2)) for b in bins) + \" and \" + \" \".join(bins)\n"
 },
 {
  "id": "strings-2015",
  "title": "Strings",
  "contest": "2015-2016 · Contest #2",
  "difficulty": "Hard",
  "tags": [
   "Simulation",
   "Game"
  ],
  "func": "solve",
  "description": "<div class=\"site-io\"><b>On this site</b> you write <code>solve(data)</code> for one test case at a time.<br><b>data</b>: one line: your occupied squares and counts, the opponent's, then the 3 rolls, separated by commas.<br><b>return</b>: your marker counts and locations off HOME-1, as in the official output.</div><p><b>PROBLEM:  </b>Duodecim Scripta, 12 Lines, is an ancient\nRoman board game.  It is played on a\nboard as shown below with each of its two players starting with 15 markers on\nhis home square.  Each player’s markers\nare a different color.  The object of the\ngame is for a player to move all his markers to his opponent’s home\nsquare. </p><p> </p><div>\n<table border=\"1\" cellpadding=\"0\" cellspacing=\"0\">\n<tbody><tr>\n<td valign=\"top\" width=\"112\">\n<p>HOME-1<o:p></o:p></p>\n</td>\n<td valign=\"top\" width=\"74\">\n<p>I<o:p></o:p></p>\n</td>\n<td valign=\"top\" width=\"74\">\n<p>II<o:p></o:p></p>\n</td>\n<td valign=\"top\" width=\"74\">\n<p>III<o:p></o:p></p>\n</td>\n<td valign=\"top\" width=\"74\">\n<p>IV<o:p></o:p></p>\n</td>\n<td valign=\"top\" width=\"74\">\n<p>V<o:p></o:p></p>\n</td>\n<td valign=\"top\" width=\"74\">\n<p>VI<o:p></o:p></p>\n</td>\n<td valign=\"top\" width=\"74\">\n<p>VII<o:p></o:p></p>\n</td>\n<td valign=\"top\" width=\"74\">\n<p>VIII<o:p></o:p></p>\n</td>\n<td valign=\"top\" width=\"74\">\n<p>IX<o:p></o:p></p>\n</td>\n<td valign=\"top\" width=\"74\">\n<p>X<o:p></o:p></p>\n</td>\n<td valign=\"top\" width=\"74\">\n<p>XI<o:p></o:p></p>\n</td>\n<td valign=\"top\" width=\"74\">\n<p>XII<o:p></o:p></p>\n</td>\n</tr>\n<tr>\n<td valign=\"top\" width=\"112\">\n<p>HOME-2<o:p></o:p></p>\n</td>\n<td valign=\"top\" width=\"74\">\n<p>XXIV<o:p></o:p></p>\n</td>\n<td valign=\"top\" width=\"74\">\n<p>XXIII<o:p></o:p></p>\n</td>\n<td valign=\"top\" width=\"74\">\n<p>XXII<o:p></o:p></p>\n</td>\n<td valign=\"top\" width=\"74\">\n<p>XXI<o:p></o:p></p>\n</td>\n<td valign=\"top\" width=\"74\">\n<p>XX<o:p></o:p></p>\n</td>\n<td valign=\"top\" width=\"74\">\n<p>XIX<o:p></o:p></p>\n</td>\n<td valign=\"top\" width=\"74\">\n<p>XVIII<o:p></o:p></p>\n</td>\n<td valign=\"top\" width=\"74\">\n<p>XVII<o:p></o:p></p>\n</td>\n<td valign=\"top\" width=\"74\">\n<p>XVI<o:p></o:p></p>\n</td>\n<td valign=\"top\" width=\"74\">\n<p>XV<o:p></o:p></p>\n</td>\n<td valign=\"top\" width=\"74\">\n<p>XIV<o:p></o:p></p>\n</td>\n<td valign=\"top\" width=\"74\">\n<p>XIII<o:p></o:p></p>\n</td>\n</tr>\n</tbody></table></div><div><br/><table border=\"1\" cellpadding=\"0\" cellspacing=\"0\"><tbody></tbody></table>The rules of the game are as follows:</div><div><span>1.</span><span new=\"\" roman\";\"=\"\" times=\"\">      </span><span>For\neach turn, three number cubes are rolled. \nThe markers are moved according to the result of the roll.  A player can move one, two or three of his\nmarkers by using the result of the 3 number cubes or by combining them.  A roll of a 5, a 4 and a 3  can  be\nplayed as follows:  move one marker 12\nsquares forward, or move one piece 9 squares forward and a second piece 3\nsquares forward, or move one piece 3 squares forward, a second piece 4 squares\nforward and a third piece 5 squares forward. \nThe three number cube results can be combined in any of the many\ncombinations possible to move</span></div><div><span>one, two or three markers.</span><p><o:p> </o:p><span>2.</span><span new=\"\" roman\";\"=\"\" times=\"\">      </span><span>If\na player’s marker is alone on a square and an opponent’s marker lands on the\nsquare, then the player’s marker must be placed back on  his \nhome square.  If two or more\nmarkers are on one square, then the opponent may not land there.  No more than five markers may occupy the same\nsquare.</span></p><p>Your task is to play a given result of a roll of the number\ncubes with the following priorities:</p><p>Your markers will start in HOME-1.  Move as many of your markers as possible as\nfar as possible off your home square. That is, if you can move all three\nmarkers, do so.  If you can only move two\nmarkers using all three number cubes, move one of the markers as far from the\nhome square as possible and move the second marker using the remaining number\ncube.  Otherwise, move one marker using\nthe highest sum possible. </p><p><o:p> </o:p></p><p>\n</p><p>If no moves are possible off the home square,\nthen  starting with a marker on the\nlowest numbered square, try to move it \nas far as possible.  Repeat the\nprocedure until the results of the roll have been used.</p><p><b>INPUT:  </b>Given: how many of\nthe numbered squares your markers occupy, the number of your markers at given\nlocations, how many of the numbered squares your opponent occupies, the number\nof your opponent’s markers at given locations and the results of the number\ncube roll. Sample data 1 states that you have 3 occupied squares as follows: 4\nmarkers at location 4, 5 markers at location 7, and 2 markers at location\n10.  Your opponent has 4 occupied squares\nas follows: 2 markers at location 9, 1 marker at location 13, 5 markers at\nlocation 15 and 3 markers at location 21. \nThe results of the roll are 3, 4 and 5.  </p><p><b>OUTPUT:  </b>Print the location\nof all your markers not on the Home-1 space. \nIn the example above you can move all three markers with the following\nresult: 1 marker at location 3, 5 at location 4, 1 at location 5, 5 at location\n7, and 2 at location 10. </p>\n</div><div class=\"site-notes\"><b>Notes about the data</b><ul><li><b>No verified solution yet.</b> The input and output formats are not fully explained, and the 5 official answers could not all be reproduced.</li></ul></div>",
  "starter": "def solve(data: str):\n    # data: one line: your occupied squares and counts, the opponent's, then the 3 rolls, separated by commas\n    # return: your marker counts and locations off HOME-1, as in the official output\n    return \"\"\n",
  "samples": [
   {
    "input": "3,5,4,5,5,2,6, 3,5,7,5,8,5,9, 1,2,3",
    "output": "1,1,1,2,1,3,5,4,5,5,2,6"
   },
   {
    "input": "3,4,1,4,2,4,3,3,5,4,5,5,5,6, 1,2,3",
    "output": "5,1,5,2,5,3"
   }
  ],
  "tests": [
   {
    "input": "3,5,1,5,2,2,3,3,5,4,5,5,5,6,4,5,6",
    "output": "5,1,5,2,2,3,1,15"
   },
   {
    "input": "3,5,4,5,5,2,6,3,5,1,5,2,5,3,1,2,1",
    "output": "4,4,5,5,2,6,1,8"
   },
   {
    "input": "3,5,1,5,2,2,3,6, 1,4,1,5,1,6,5,7,5,8,2,9,4,5,6",
    "output": "5,1,5,2,2,3,1,4,1,5,1,6"
   }
  ],
  "hints": [
   "Each occupied square is given as count, location.",
   "Try every way to split the three rolls among one, two or three markers, following the priorities in order."
  ],
  "solution": null,
  "unverified": true
 },
 {
  "id": "abc-2015",
  "title": "ABC",
  "contest": "2015-2016 · Contest #3",
  "difficulty": "Medium",
  "tags": [
   "Brute Force",
   "Grid"
  ],
  "func": "solve",
  "description": "<div class=\"site-io\"><b>On this site</b> you write <code>solve(data)</code> for one test case at a time.<br><b>data</b>: one line: the count, then location/letter pairs, separated by commas.<br><b>return</b>: the 9 letters of the grid.</div><span style=\"white-space: pre-wrap;\">PROBLEM: Easy as ABC is a puzzle game by Wei-Hwa Huang. In the puzzle the letters A, B and C are placed in the grid so that each letter appears just once in each row and column. In addition some letters will be placed in the puzzle at the start of the game. The game is played on a 3 x 3 grid.<br/><img src=\"img/63a31ad3addde-1671633619.JPG\" style=\"max-width:100%;height:auto;background:#fff\"/><br/>INPUT: There will be 5 lines of input. Each line will contain the number of letters in the grid at the start of the game followed by their location (see Grid #1) and the letter at that location. The data for Grid #2 is Sample Data #1.<br/>OUTPUT: For each input line print the resulting grid with the letters in the correct positions. The letters must be printed on one line in grid number order 1 – 9.</span>",
  "starter": "def solve(data: str):\n    # data: one line: the count, then location/letter pairs, separated by commas\n    # return: the 9 letters of the grid\n    return \"\"\n",
  "samples": [
   {
    "input": "3, 1, A, 3, C, 8, A",
    "output": "ABCBCACAB"
   },
   {
    "input": "3, 1, A, 6, C, 8, B",
    "output": "ACBBACCBA"
   },
   {
    "input": "3, 1, B, 6, B, 9, C",
    "output": "BCACABABC"
   },
   {
    "input": "2, 1, C, 5, B",
    "output": "CABABCBCA"
   },
   {
    "input": "2, 3, B, 7, A",
    "output": "CABBCAABC"
   }
  ],
  "tests": [
   {
    "input": "4, 1, A, 2, B, 8, A. 9, B",
    "output": "ABCBCACAB"
   },
   {
    "input": "3, 1, A, 2, B, 9, A",
    "output": "ABCCABBCA"
   },
   {
    "input": "3, 3, C, 6, B, 7, C",
    "output": "BACACBCBA"
   },
   {
    "input": "2, 7, A, 6, C",
    "output": "CBABACACB"
   },
   {
    "input": "2, 1, C, 6, A",
    "output": "CABBCAABC"
   }
  ],
  "hints": [
   "Each row is a permutation of ABC — only 6 options per row.",
   "Try all 216 combinations; keep the one with valid columns that matches the given letters. Split on commas, periods and spaces: one input has a typo."
  ],
  "solution": "import re\nfrom itertools import permutations, product\n\n\ndef solve(data):\n    from itertools import permutations, product\n    t = [x for x in re.split(r\"[,.\\s]+\", data) if x]\n    n = int(t[0])\n    given = {int(t[1 + 2 * i]) - 1: t[2 + 2 * i] for i in range(n)}\n    rows = [\"\".join(p) for p in permutations(\"ABC\")]\n    for r1, r2, r3 in product(rows, repeat=3):\n        g = r1 + r2 + r3\n        if all(len({g[c], g[c + 3], g[c + 6]}) == 3 for c in range(3)) and all(g[i] == v for i, v in given.items()):\n            return g\n    return \"NONE\"\n"
 },
 {
  "id": "reg-exp-2015",
  "title": "Reg Exp",
  "contest": "2015-2016 · Contest #4",
  "difficulty": "Medium",
  "tags": [
   "Regular Expressions",
   "String"
  ],
  "func": "solve",
  "description": "<div class=\"site-io\"><b>On this site</b> you write <code>solve(data)</code> for one test case at a time.<br><b>data</b>: 2 lines: the 10 strings separated by commas, then one regular expression.<br><b>return</b>: the matching strings separated by <code>, </code>, or <code>NONE</code>.</div><p>PROBLEM:  Regular Expressions is one\nof the ACSL categories that is usually only tested at the ACSL Invitational\nAll-Star Contest.  However, it is being\nused here as a programming problem to show how a long string or multiple\nstrings can be written in condensed format. \nThe concept of regular expressions was first formalized by Stephen\nKleene in the 1950s. The following operations are used:</p><table border=\"1\" cellpadding=\"0\" cellspacing=\"0\">\n<tbody><tr>\n<td valign=\"top\" width=\"81\">\n<p><b><span>˙<o:p></o:p></span></b></p>\n</td>\n<td valign=\"top\" width=\"730\">\n<p><span>Matches any single character.  Ex: \n  a.c matches aac, abc, acc, adc, a#c, a4c…etc.<o:p></o:p></span></p>\n</td>\n</tr>\n<tr>\n<td valign=\"top\" width=\"81\">\n<p>[ ]<o:p></o:p></p>\n</td>\n<td valign=\"top\" width=\"730\">\n<p><span>Matches a single character contained within\n  the brackets.  Ex: [abc] matches a, b,\n  or c.<o:p></o:p></span></p>\n</td>\n</tr>\n<tr>\n<td valign=\"top\" width=\"81\">\n<p>[^]<o:p></o:p></p>\n</td>\n<td valign=\"top\" width=\"730\">\n<p><span>Matches any single character not contained\n  within the brackets.  [^abc] matches\n  any character other than a, b, or c.<o:p></o:p></span></p>\n</td>\n</tr>\n<tr>\n<td valign=\"top\" width=\"81\">\n<p>*<o:p></o:p></p>\n</td>\n<td valign=\"top\" width=\"730\">\n<p><span>Matches the preceding character zero or\n  more times.  Ex; a*b matches b, ab,\n  aab, aaab, …etc.<o:p></o:p></span></p>\n</td>\n</tr>\n<tr>\n<td valign=\"top\" width=\"81\">\n<p>{m,n}<o:p></o:p></p>\n</td>\n<td valign=\"top\" width=\"730\">\n<p><span>Matches the preceding character at least m\n  but not more than n times.  Ex: a{3,5}\n  matches aaa, aaaa, or aaaaa.<o:p></o:p></span></p>\n</td>\n</tr>\n</tbody></table><p>INPUT:  There will be 6 lines of\ninput.  The first line will contain 10\ncharacter strings. The last 5 lines will contain a valid regular expression\nstring.  Each regular expression will\nhave at most one (1) operator.</p><p>\n<span calibri\",\"sans-serif\";=\"\" en-us;mso-bidi-language:ar-sa\"=\"\" minor-latin;mso-hansi-theme-font:minor-latin;mso-bidi-font-family:\"times=\"\" mso-ascii-theme-font:minor-latin;mso-fareast-font-family:calibri;mso-fareast-theme-font:=\"\" mso-bidi-theme-font:minor-bidi;mso-ansi-language:en-us;mso-fareast-language:=\"\" new=\"\" roman\";=\"\">OUPUT: \nFor each regular expression print all the character strings that are\nmatches to the strings on Line #1.  If\nnone match, then print NONE.  <b>#</b> is used here to represent the empty\nstring.</span></p><div class=\"site-notes\"><b>Notes about the data</b><ul><li>The site's answer column is shifted one row; only answers that could be paired with their expressions are used (4 cases).</li></ul></div>",
  "starter": "def solve(data: str):\n    # data: 2 lines: the 10 strings separated by commas, then one regular expression\n    # return: the matching strings separated by , , or NONE\n    return \"\"\n",
  "samples": [
   {
    "input": "#, aac, acc, abc, ac, abbc, abbbc, abbbbc, aabc, accb\na.c",
    "output": "aac, acc, abc"
   },
   {
    "input": "#, aac, acc, abc, ac, abbc, abbbc, abbbbc, aabc, accb\na[ab]c",
    "output": "aac, abc"
   }
  ],
  "tests": [
   {
    "input": "#, aac, acc, abc, ac, abbc, abbbc, abbbbc, aabc, accb\na[^ab]c",
    "output": "acc"
   },
   {
    "input": "#, xx, yz, xz, xy, xyz, xxyz, xyyz, yzz, xxxyz\nx[xyz]yz",
    "output": "xxyz, xyyz"
   }
  ],
  "hints": [
   "Python's re.fullmatch understands ., [ ], [^ ], * and {m,n} directly.",
   "# stands for the empty string."
  ],
  "solution": "import re\n\n\ndef solve(data):\n    words_line, rx = data.strip().splitlines()\n    words = [w.strip() for w in words_line.split(\",\")]\n    pattern = rx.strip()\n    hits = []\n    for w in words:\n        s = \"\" if w == \"#\" else w\n        if re.fullmatch(pattern, s):\n            hits.append(w)\n    return \", \".join(hits) or \"NONE\"\n"
 },
 {
  "id": "booleo-2015",
  "title": "Booleo",
  "contest": "2015-2016 · Finals #1",
  "difficulty": "Medium",
  "tags": [
   "Boolean Algebra",
   "Simulation"
  ],
  "func": "solve",
  "description": "<div class=\"site-io\"><b>On this site</b> you write <code>solve(data)</code> for one test case at a time.<br><b>data</b>: one line: the number of BINARY cards, their hex value, then the gate cards, separated by commas.<br><b>return</b>: <code>TRUE</code>, or one line per error <code>row, col, GATE</code> (a list, or one per line).</div><span style=\"white-space: pre-wrap;\">Booleo is a card game using boolean logic gates. It was first published by Tessera Games LLC in 2009. The cards are of 2 types: BINARY (always on the bottom row) which contain either a 1 or a 0 and GATES which contain the operators AND, OR and XOR with a result of 1 or 0.\n\nThe object of the game is to try, with the cards dealt, to build a pyramid of cards that follow the boolean rules. In the diagram below the 1 and 0 cards on the bottom row at locations (1,1) and (1,2) are OR’ed to get a result of 1. The 0 and 1 cards at locations (1,2) and (1,3) are XOR’ed to get a result of 1. The 1 and 1 cards at locations (1,3) and (1,4) are AND’ed to get a result of 1. All of those results are correct. Continuing to the next level the 1 and 1 cards at locations (2,1) and (2,2) are XOR’ed to get a result of 0. The process continues in this manner until the pyramid is complete. \n\n<img height=\"250\" src=\"img/61cde039c9635-1640882233.jpg\" style=\"max-width:100%;height:auto;background:#fff\"/>\n\nINPUT: There will be 10 (note only 5 are shown in the Sample Input) lines of input. Each input line will contain the number of BINARY cards followed by their representation in hexadecimal. In Sample Input #1 the B would be converted to binary 1011 as shown in the diagram above. This will be followed by the GATE cards used to form the pyramid. Sample Input line #1 has the data for the pyramid above. The number of BINARY cards will not be more than 6. To shorten the input A, R and X will be used to represent AND, OR and XOR\n\nOUTPUT: For each input line build the pyramid using the list of cards given and in the order given. If the pyramid is correct, then print TRUE. If it is not correct, then print the location (row, col order) that produces the first error (left to right and bottom to top) and from the list below, in order, print the first gate that corrects the error and keeps the binary value the same. If there is no correction possible, print NONE and do not seek other errors. \n\nAND1, OR1, XOR1, AND0, OR0, XOR0\n\nA pyramid could have more than one error. Print each error on a new line. Find all errors and print their location and the correction GATE(S) as described above. </span><div class=\"site-notes\"><b>Notes about the data</b><ul><li>The official data gives the 10 lines as one block; each line is its own case here. One garbled line was left out.</li></ul></div>",
  "starter": "def solve(data: str):\n    # data: one line: the number of BINARY cards, their hex value, then the gate cards, separated by commas\n    # return: TRUE, or one line per error row, col, GATE (a list, or one per line)\n    return \"\"\n",
  "samples": [
   {
    "input": "4, B, R1, X1, A1, X0, A1, A0",
    "output": "TRUE"
   },
   {
    "input": "3, 6, A1, X0, R1",
    "output": "2, 2, AND0"
   },
   {
    "input": "4, 6, A0, X1, A0, R0, R1, X1",
    "output": "2, 2, AND1\n3, 1, AND0"
   },
   {
    "input": "5, 0,  A0, R1, A0, A0, X1, X1, R1, A0, R0, X0",
    "output": "2, 2, NONE"
   },
   {
    "input": "6, 33, A1, R1, X0, R1, A1, R1, A0, A0, R1, X1, R0, X1, A0, R1, X1",
    "output": "TRUE"
   }
  ],
  "tests": [
   {
    "input": "3, 6, A0, R1, A1",
    "output": "2, 1, XOR0\n3, 1, OR1"
   },
   {
    "input": "3, 6, X0, X0, R1",
    "output": "2, 2, AND0\n3, 1, NONE"
   },
   {
    "input": "3, 6, X1, R1, A1",
    "output": "2, 1, AND1"
   },
   {
    "input": "4, F, X1, R1, A1, R0, R1, X1",
    "output": "2, 1, AND1\n3, 1, XOR0"
   },
   {
    "input": "4, C, A1, R1, X1, R0, X0, A1",
    "output": "2, 3, NONE"
   },
   {
    "input": "4, 0, A0, X0, R0, X0, A0, R0",
    "output": "TRUE"
   },
   {
    "input": "5, 1F, R1, X1, R1, X1, A1, A1, R1, A1, X1, A1",
    "output": "2, 2, AND1\n2, 4, AND1\n4, 2, AND1"
   },
   {
    "input": "5, 4, A0, X0, R0, X0, A1, R1, R0, A0, R0, A1",
    "output": "2, 2, AND0\n2, 3, AND0\n3, 1, NONE"
   },
   {
    "input": "6, 38, A1, R1, X1, R1, A1, X0, X0, X0, X0, A1, R0, A1, X1, X1, A0",
    "output": "2, 4, NONE"
   }
  ],
  "hints": [
   "Expand the hex value to exactly n bits for row 1. Gate cards fill row 2 left to right, then row 3, …",
   "A card is wrong if its gate applied to the two cards below does not give its value. The fix is the first of AND1, OR1, XOR1, AND0, OR0, XOR0 with the same value that works.",
   "If no gate fixes it, print NONE and stop checking that pyramid. Later rows use the cards' written values."
  ],
  "solution": "GATES = [(\"AND\", 1), (\"OR\", 1), (\"XOR\", 1), (\"AND\", 0), (\"OR\", 0), (\"XOR\", 0)]\nOPS = {\"A\": \"AND\", \"R\": \"OR\", \"X\": \"XOR\"}\n\n\ndef _gate(op, a, b):\n    return {\"AND\": a & b, \"OR\": a | b, \"XOR\": a ^ b}[op]\n\n\ndef solve(data):\n    out = []\n    for line in data.strip().splitlines():\n        t = [x.strip() for x in line.split(\",\") if x.strip()]\n        n = int(t[0])\n        row = [int(b) for b in bin(int(t[1], 16))[2:].zfill(n)]\n        cards = [(OPS[c[0]], int(c[1])) for c in t[2:]]\n        k, r, res = 0, 2, []\n        stop = False\n        while len(row) > 1 and not stop:\n            nxt = []\n            for col in range(len(row) - 1):\n                op, val = cards[k]; k += 1\n                if _gate(op, row[col], row[col + 1]) != val:\n                    fix = next((f\"{o}{v}\" for o, v in GATES if v == val and _gate(o, row[col], row[col + 1]) == val), None)\n                    res.append(f\"{r}, {col + 1}, {fix or 'NONE'}\")\n                    if fix is None:\n                        stop = True; break\n                nxt.append(val)\n            row = nxt; r += 1\n        out += res or [\"TRUE\"]\n    return \"\\n\".join(out)\n"
 },
 {
  "id": "binary-fractions-2015",
  "title": "Binary Fractions",
  "contest": "2015-2016 · Finals #2",
  "difficulty": "Medium",
  "tags": [
   "Math",
   "Bits"
  ],
  "func": "solve",
  "description": "<div class=\"site-io\"><b>On this site</b> you write <code>solve(data)</code> for one test case at a time.<br><b>data</b>: one line: a and b, separated by a comma.<br><b>return</b>: the binary value with 6 places and its decimal value with 6 places.</div><p>PROBLEM: Convert a decimal fraction to a binary fraction. As an example, to convert 1/3\nto binary means: 1/3 = 0 × 2<span><sup>−1</sup></span> + 1 × 2<span><sup>−2</sup></span> + 0 × 2<span><sup>−3</sup></span> + 1 × 2<span><sup>−4</sup></span> + ... = 0.0101…<span><sub>2</sub></span> = 0.25\n+0.0625+… = 0.3125 + ... In this case an exact value cannot be found with a sum of a finite\nnumber of inverse powers of two, the zeros and ones in the binary representation of 1/3\nalternate forever. The point in binary fraction is called a radix point. </p><p> INPUT: There will be 5 lines of input. Each line will contain 2 natural numbers that\nrepresent a rational number in a/b form. That is 1, 2 represents 1/2.</p><p> OUTPUT: For each line of input write the represented rational number as a radix binary\nnumber with 6 radix places and the 6 decimal place value of that binary radix number. Both\nanswers must be correct to earn the point. Note that all answers have a digit to the left of the\nradix or decimal point.</p><p> Sample Input #1asks that 3/10 be converted to binary with 6 radix places and then to convert\nthat number back to a decimal number truncated to 6 decimal places. </p>",
  "starter": "def solve(data: str):\n    # data: one line: a and b, separated by a comma\n    # return: the binary value with 6 places and its decimal value with 6 places\n    return \"\"\n",
  "samples": [
   {
    "input": "3, 10",
    "output": "0.010011, 0.296875"
   },
   {
    "input": "1, 4",
    "output": "0.010000, 0.250000"
   },
   {
    "input": "3, 5",
    "output": "0.100110, 0.593750"
   },
   {
    "input": "5, 8",
    "output": "0.101000, 0.625000"
   },
   {
    "input": "33, 25",
    "output": "1.010100, 1.312500"
   }
  ],
  "tests": [
   {
    "input": "3, 4",
    "output": "0.110000, 0.750000"
   },
   {
    "input": "5, 12",
    "output": "0.011010, 0.406250"
   },
   {
    "input": "4, 50",
    "output": "0.000101, 0.078125"
   },
   {
    "input": "7, 9",
    "output": "0.110001, 0.765625"
   },
   {
    "input": "38, 5",
    "output": "111.100110, 7.593750"
   }
  ],
  "hints": [
   "Use fractions.Fraction to avoid rounding errors.",
   "Integer part in binary, then double the fraction 6 times and take the integer bit each time."
  ],
  "solution": "from fractions import Fraction\n\n\ndef solve(data):\n    a, b = [int(x) for x in data.split(\",\")]\n    q = Fraction(a, b)\n    ip = int(q)\n    frac = q - ip\n    bits = \"\"\n    for _ in range(6):\n        frac *= 2\n        bits += str(int(frac))\n        frac -= int(frac)\n    val = ip + sum(Fraction(int(c), 2 ** (k + 1)) for k, c in enumerate(bits))\n    return f\"{bin(ip)[2:]}.{bits}, {float(val):.6f}\"\n"
 },
 {
  "id": "egyptian-multiplication-2015",
  "title": "Egyptian Multiplication",
  "contest": "2015-2016 · Finals #3",
  "difficulty": "Easy",
  "tags": [
   "Math"
  ],
  "func": "solve",
  "description": "<div class=\"site-io\"><b>On this site</b> you write <code>solve(data)</code> for one test case at a time.<br><b>data</b>: one line: two positive integers, separated by a comma.<br><b>return</b>: the values to add, high to low, separated by <code>, </code>.</div><p>PROBLEM: Ancient Egyptian Multiplication is a systematic method for multiplying two numbers that does\nnot require multiplication tables, only the ability to double, and to add. It decomposes larger multiplicand into a\nsum of powers of two and creates a table of doublings of the smaller multiplicand.\n</p><p>Example of the decomposition of the number 25:</p><p>The largest power of two less than or equal to 25 is 16: 25 – 16 = 9\n</p><p>The largest power of two less than or equal to 9 is 8: 9 – 8 = 1\n</p><p>The largest power of two less than or equal to 1 is 1: 1 – 1 = 0\n25 is thus the sum of the powers of two: 16, 8 and 1. </p><p>After the decomposition of the larger multiplicand, it is necessary to construct a table of powers of two times\nthe smaller multiplicand from one up to the largest power of two found during the decomposition. In the table, a\nline is obtained by multiplying the preceding line by two.\n</p><p>For example, if the largest power of two found during the decomposition is 16, and the smaller multiplicand is\n7, the table is created as follows:</p><p><img src=\"img/6082b62032431-1619179040.JPG\" style=\"max-width:100%;height:auto;background:#fff\"/></p><p>Only adding the column values that use the powers of 2 used in the decomposition (1, 8 and 16) above produces\na sum of 175 (7 + 56 + 112) that is the product of 25 and 7.\n</p><p>INPUT: There will be 10 lines of input. Each line will contain 2 positive integers.\n</p><p>OUTPUT: For each input line print the values (in numerical order from high to low) that would be added to\nproduce the correct product. </p>",
  "starter": "def solve(data: str):\n    # data: one line: two positive integers, separated by a comma\n    # return: the values to add, high to low, separated by , \n    return \"\"\n",
  "samples": [
   {
    "input": "25, 7",
    "output": "112, 56, 7"
   },
   {
    "input": "36, 8",
    "output": "256, 32"
   },
   {
    "input": "80, 12",
    "output": "768, 192"
   },
   {
    "input": "135, 10",
    "output": "1280, 40, 20, 10"
   },
   {
    "input": "25, 600",
    "output": "12800, 1600, 400, 200"
   }
  ],
  "tests": [
   {
    "input": "18, 12",
    "output": "192, 24"
   },
   {
    "input": "75, 15",
    "output": "960, 120, 30, 15"
   },
   {
    "input": "24, 96",
    "output": "1536, 768"
   },
   {
    "input": "8, 36",
    "output": "256, 32"
   },
   {
    "input": "250, 60",
    "output": "7680, 3840, 1920, 960, 480, 120"
   },
   {
    "input": "44, 11",
    "output": "352, 88, 44"
   },
   {
    "input": "200, 10",
    "output": "1280, 640, 80"
   },
   {
    "input": "5, 1",
    "output": "4, 1"
   },
   {
    "input": "63, 31",
    "output": "992, 496, 248, 124, 62, 31"
   },
   {
    "input": "12, 4",
    "output": "32, 16"
   },
   {
    "input": "1, 15",
    "output": "8, 4, 2, 1"
   },
   {
    "input": "45, 76",
    "output": "2880, 360, 180"
   },
   {
    "input": "688, 812",
    "output": "352256, 176128, 22016, 5504, 2752"
   },
   {
    "input": "78, 35",
    "output": "2240, 280, 140, 70"
   },
   {
    "input": "64, 128",
    "output": "8192"
   }
  ],
  "hints": [
   "Decompose the larger number into powers of two (largest first).",
   "Each power p contributes smaller × p."
  ],
  "solution": "def solve(data):\n    a, b = [int(x) for x in data.split(\",\")]\n    big, small = max(a, b), min(a, b)\n    out = []\n    p = 1\n    while p * 2 <= big:\n        p *= 2\n    rem = big\n    while p:\n        if p <= rem:\n            out.append(small * p); rem -= p\n        p //= 2\n    return \", \".join(map(str, out))\n"
 },
 {
  "id": "uuencode-2015",
  "title": "Uuencode",
  "contest": "2015-2016 · Finals #4",
  "difficulty": "Medium",
  "tags": [
   "Bits",
   "String"
  ],
  "func": "solve",
  "description": "<div class=\"site-io\"><b>On this site</b> you write <code>solve(data)</code> for one test case at a time.<br><b>data</b>: one line: the string.<br><b>return</b>: its uuencoding.</div><p>PHP is a server-side scripting language created in 1995 and designed for web development but also used as a general-purpose programming language. PHP was created by Rasmus Lerdorf . While PHP originally stood for Personal Home Page, it now stands for PHP: Hypertext Preprocessor.\n</p><p>PHP has a long list of functions that operate on string data. For this program you will be asked to code the algorithm that replicates the uuencode function. The name uuencode is derived from \"Unix-to-Unix encoding\". The mechanism of uuencoding repeats the following for every 3 bytes:\n</p><p>\n1.       Convert each character to its ASCII decimal value.\n</p><p>\n2.       Convert the decimal value to its 8 bit binary value.\n</p><p>\n3.       Split into 6-bit groupings, each representing a value in the range 0 to 63.\n</p><p>\n4.       Add 32 to each of the values. With the addition of 32 the possible results will be between 32 (\" \" space) and 95 (\"_\" underline). If the result is a 32 print a \"~\" ASCII 126 to show the space.\n</p><p>\n5.       Output the ASCII equivalent of these values.</p><p>\n\nIf the given string length is not divisible by 3 then add zeros to the end of the string to make it divisible by 3. </p><p>The encoding process is demonstrated by this table, which shows the derivation of the above encoding for Cat.</p><p><img src=\"img/607b1c892ba79-1618680969.JPG\" style=\"max-width:100%;height:auto;background:#fff\"/></p><p>\n</p><p>INPUT: There will be 10 lines of input. Each line will contain a character string of fewer than 100 characters.</p><p>\n\n\nOUTPUT: Using the algorithm above, print the uuencoding for the given string.</p><p></p><p>INPUT: There will be 10 lines of input. Each line will contain a character string of fewer than 100 characters.\n</p><p>OUTPUT: Using the algorithm above, print the uuencoding for the given string. </p><div class=\"site-notes\"><b>Notes about the data</b><ul><li>Two official answers did not match their inputs (<code>cat</code> was given the encoding of <code>Cat</code>, and <code>Cats</code> was cut short); both are corrected using the stated algorithm.</li></ul></div>",
  "starter": "def solve(data: str):\n    # data: one line: the string\n    # return: its uuencoding\n    return \"\"\n",
  "samples": [
   {
    "input": "cat",
    "output": "8V%T"
   },
   {
    "input": "tiger",
    "output": "=&EG97(P"
   },
   {
    "input": "Cats",
    "output": "0V%T<S~P"
   },
   {
    "input": "Mathematics",
    "output": "36%T:&5M871I8W,P"
   },
   {
    "input": "String Data",
    "output": "4W1R:6YG($1A=&$P"
   }
  ],
  "tests": [
   {
    "input": "PHP",
    "output": "4$A0"
   },
   {
    "input": "ACSL!",
    "output": "04-33\"$P"
   },
   {
    "input": "division",
    "output": "9&EV:7-I;VXP"
   },
   {
    "input": "May 2016",
    "output": "36%Y(#(P,38P"
   },
   {
    "input": "Test Output",
    "output": "5&5S=\"!/=71P=70P"
   }
  ],
  "hints": [
   "Pad the string with the character 0 until its length is a multiple of 3.",
   "Take 6 bits at a time, add 32, and use ~ instead of a space."
  ],
  "solution": "def solve(data):\n    s = data.rstrip(\"\\n\").encode(\"latin-1\")\n    while len(s) % 3:\n        s += b\"0\"                   # padded with the character \"0\", as the official answers show\n    bits = \"\".join(bin(ch)[2:].zfill(8) for ch in s)\n    out = \"\"\n    for k in range(0, len(bits), 6):\n        v = int(bits[k:k + 6], 2) + 32\n        out += \"~\" if v == 32 else chr(v)\n    return out\n"
 }
];
