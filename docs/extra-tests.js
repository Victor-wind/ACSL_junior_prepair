// Extra test cases (beyond the official ACSL data), generated from the verified
// reference solutions. Only inputs the problem statements answer unambiguously.
// Used by Submit, after the samples and the official tests.
window.EXTRA_TESTS = {
  "number-transformation": [
    {
      "input": "5 1 3",
      "output": "2"
    },
    {
      "input": "9 1 1",
      "output": "8"
    },
    {
      "input": "100000000000000 15 3",
      "output": "400000000000000"
    },
    {
      "input": "41 1 736",
      "output": "47"
    },
    {
      "input": "9606111 5 8",
      "output": "9680000"
    },
    {
      "input": "2 1 5",
      "output": "7"
    },
    {
      "input": "96430137422344 8 36",
      "output": "96430190000000"
    },
    {
      "input": "974460 3 7",
      "output": "974100"
    },
    {
      "input": "95951264086 9 47",
      "output": "95300000000"
    },
    {
      "input": "898 3 968",
      "output": "900"
    },
    {
      "input": "381202 4 508",
      "output": "389000"
    },
    {
      "input": "535212071 2 921",
      "output": "535212090"
    }
  ],
  "string-stats": [
    {
      "input": "Hello, World!",
      "output": "7\n3\n2\n3\nHello"
    },
    {
      "input": "A",
      "output": "1\n1\n1\n1\nA"
    },
    {
      "input": "Zebras zigzag; zebras zoom.",
      "output": "10\n8\n1\n5\nZebras"
    },
    {
      "input": "aaa BBB ccc",
      "output": "3\n3\n3\n3\naaa"
    },
    {
      "input": "The cat and the dog ate the big red apple.",
      "output": "14\n12\n1\n6\napple"
    },
    {
      "input": "Python is FUN, and ACSL is even more FUN!",
      "output": "18\n11\n11\n5\nPython"
    },
    {
      "input": "Is it 42 or 7? Nobody knows, Mrs Smith said.",
      "output": "14\n9\n4\n5\nNobody"
    },
    {
      "input": "Programming contests reward careful reading and testing.",
      "output": "17\n16\n1\n6\nProgramming"
    },
    {
      "input": "Every good boy deserves fudge, every good girl too.",
      "output": "14\n17\n1\n8\ndeserves"
    },
    {
      "input": "OK so we meet at noon on Monday in Room B.",
      "output": "14\n14\n5\n8\nMonday"
    }
  ],
  "duplicates": [
    {
      "input": "1 a",
      "output": "1"
    },
    {
      "input": "1 zyxwvu",
      "output": "6"
    },
    {
      "input": "1 abcdef",
      "output": "1"
    },
    {
      "input": "3 aaaa",
      "output": "1"
    },
    {
      "input": "5 Mississippi",
      "output": "3"
    },
    {
      "input": "4 banana split",
      "output": "2"
    },
    {
      "input": "10 The rain in Spain stays mainly",
      "output": "7"
    },
    {
      "input": "6 ACSL rocks!",
      "output": "3"
    },
    {
      "input": "2 Zz Yy Xx",
      "output": "3"
    },
    {
      "input": "8 programming is 100% fun",
      "output": "5"
    }
  ],
  "acsl-abc": [
    {
      "input": "4, 5, A, 4, C, 7, A, 9, C",
      "output": "BCACABABC"
    },
    {
      "input": "4, 2, C, 4, B, 6, C, 7, C",
      "output": "ACBBACCBA"
    },
    {
      "input": "3, 6, C, 9, B, 7, A",
      "output": "CBABACACB"
    },
    {
      "input": "4, 4, A, 5, B, 7, C, 3, A",
      "output": "BCAABCCAB"
    },
    {
      "input": "4, 2, B, 3, A, 9, C, 8, A",
      "output": "CBAACBBAC"
    },
    {
      "input": "4, 9, C, 1, B, 3, A, 7, A",
      "output": "BCACABABC"
    },
    {
      "input": "3, 3, A, 4, C, 8, B",
      "output": "BCACABABC"
    },
    {
      "input": "3, 8, C, 6, B, 1, A",
      "output": "ABCCABBCA"
    },
    {
      "input": "4, 2, C, 9, A, 4, B, 1, A",
      "output": "ACBBACCBA"
    },
    {
      "input": "2, 1, A, 5, B",
      "output": "ACBCBABAC"
    }
  ],
  "acsl-scrabble": [
    {
      "input": "M, X, X, Y, 1",
      "output": "31"
    },
    {
      "input": "D, J, R, Y, 32",
      "output": "96"
    },
    {
      "input": "D, X, J, B, 25",
      "output": "66"
    },
    {
      "input": "V, D, D, X, 3",
      "output": "24"
    },
    {
      "input": "V, V, D, J, 23",
      "output": "66"
    },
    {
      "input": "R, V, A, E, 35",
      "output": "12"
    },
    {
      "input": "E, A, M, M, 16",
      "output": "24"
    },
    {
      "input": "A, A, J, Y, 34",
      "output": "16"
    },
    {
      "input": "B, Y, M, E, 31",
      "output": "42"
    },
    {
      "input": "Y, X, X, D, 22",
      "output": "78"
    }
  ],
  "print-formatting": [
    {
      "input": "&&&&&&&&, 7",
      "output": "*******7"
    },
    {
      "input": "&&&, 999",
      "output": "999"
    },
    {
      "input": "&&&&&, 1",
      "output": "****1"
    },
    {
      "input": "$&&&&&&, 5",
      "output": "$5"
    },
    {
      "input": "$&, 7",
      "output": "$7"
    },
    {
      "input": "*$&&&&&, 42",
      "output": "***$42"
    },
    {
      "input": "*$&&&, 100",
      "output": "$100"
    },
    {
      "input": "&&&&&-, -7",
      "output": "****7-"
    },
    {
      "input": "&&&&&&&-, 900",
      "output": "****900*"
    },
    {
      "input": "&&&-, -100",
      "output": "100-"
    },
    {
      "input": "&&&&&,&&&, 1234567",
      "output": "*1,234,567"
    },
    {
      "input": "&,&&&&, 98765",
      "output": "98,765"
    },
    {
      "input": "&&&,&&&&&, 3000000",
      "output": "*3,000,000"
    },
    {
      "input": "&&&&,&, 1000",
      "output": "*1,000"
    }
  ],
  "acsl-fanorona": [
    {
      "input": "2, 2, 7, 5, 6, 18, 21, 23, 25",
      "output": "6"
    },
    {
      "input": "5, 1, 5, 16, 22, 23, 3, 7, 17, 20",
      "output": "NONE"
    },
    {
      "input": "5, 6, 10, 11, 15, 17, 5, 4, 9, 16, 21, 24",
      "output": "16"
    },
    {
      "input": "2, 18, 19, 4, 7, 10, 22, 24",
      "output": "24"
    },
    {
      "input": "2, 6, 11, 4, 1, 3, 9, 23",
      "output": "NONE"
    },
    {
      "input": "4, 1, 11, 18, 19, 5, 2, 4, 7, 22, 25",
      "output": "NONE"
    },
    {
      "input": "3, 2, 4, 5, 2, 12, 17",
      "output": "12, 17"
    },
    {
      "input": "3, 13, 23, 24, 3, 8, 12, 18",
      "output": "12"
    },
    {
      "input": "4, 5, 7, 13, 21, 4, 1, 14, 16, 20",
      "output": "14"
    },
    {
      "input": "4, 1, 6, 17, 24, 3, 5, 11, 18",
      "output": "18"
    },
    {
      "input": "4, 4, 12, 16, 21, 4, 17, 18, 22, 24",
      "output": "17, 22"
    },
    {
      "input": "5, 5, 15, 19, 22, 25, 3, 9, 11, 14",
      "output": "9, 14"
    }
  ],
  "acsl-numble": [
    {
      "input": "1111111, 7",
      "output": "NONE"
    },
    {
      "input": "5555555, 3",
      "output": "555"
    },
    {
      "input": "9999999, 5",
      "output": "99999"
    },
    {
      "input": "1234567, 2",
      "output": "64, 73"
    },
    {
      "input": "1111112, 4",
      "output": "2111"
    },
    {
      "input": "9182736, 4",
      "output": "9876"
    },
    {
      "input": "5432154, 2",
      "output": "55"
    },
    {
      "input": "2658539, 7",
      "output": "NONE"
    },
    {
      "input": "5463925, 4",
      "output": "9655"
    },
    {
      "input": "8771967, 4",
      "output": "9777, 9876"
    },
    {
      "input": "2899476, 7",
      "output": "9987642"
    },
    {
      "input": "6173159, 7",
      "output": "NONE"
    }
  ]
};
