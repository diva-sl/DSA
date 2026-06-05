// Pattern 12
// Subscribe to TUF+

// Hints
// Company
// Given an integer n. You need to recreate the pattern given below for any value of N. Let's say for N = 5, the pattern should look like as below:

// 1        1
// 12      21
// 123    321
// 1234  4321
// 1234554321

// Print the pattern in the function given to you.

// Example 1

// Input: n = 4
class Solution {
  pattern12(n) {
    let spaces = 2 * (n - 1);

    for (let i = 1; i <= n; i++) {
      let row = "";

      // Left numbers
      for (let j = 1; j <= i; j++) {
        row += j;
      }

      // Middle spaces
      for (let j = 1; j <= spaces; j++) {
        row += " ";
      }

      // Right numbers
      for (let j = i; j >= 1; j--) {
        row += j;
      }

      console.log(row);

      spaces -= 2;
    }
  }
}

const solution = new Solution();
solution.pattern12(5);
