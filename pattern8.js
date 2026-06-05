// Pattern 8
// Subscribe to TUF+

// Hints
// Company
// Given an integer n. You need to recreate the pattern given below for any value of N. Let's say for N = 5, the pattern should look like as below:

// *********
//  *******
//   *****
//    ***
//     *

// Print the pattern in the function given to you.

// Example 1

// Input: n = 4

class Solution {
  pattern8(n) {
    for (let i = 1; i <= n; i++) {
      let row = "";
      for (let j = 1; j < i; j++) {
        row += " ";
      }
      for (let k = 1; k <= 2 * (n - i) + 1; k++) {
        row += "*";
      }
      console.log(row);
    }
  }
}

const solution = new Solution();
solution.pattern8(4);
solution.pattern8(5);
solution.pattern8(10);
solution.pattern8(100);
