// Pattern 14
// Subscribe to TUF+

// Hints
// Company
// Given an integer n. You need to recreate the pattern given below for any value of N. Let's say for N = 5, the pattern should look like as below:

// A

// AB

// ABC

// ABCD

// ABCDE

// Print the pattern in the function given to you.

// Example 1

// Input: n = 4

class Solution {
  pattern14(n) {
    for (let i = 1; i <= n; i++) {
      let row = "";
      for (let j = 1; j <= i; j++) {
        row += String.fromCharCode(64 + j);
      }
      console.log(row);
    }
  }
}

const solution = new Solution();
solution.pattern14(4);
solution.pattern14(5);
solution.pattern14(10);
solution.pattern14(26);
