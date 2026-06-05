// Pattern 13
// Subscribe to TUF+

// Hints
// Company
// Given an integer n. You need to recreate the pattern given below for any value of N. Let's say for N = 5, the pattern should look like as below:

// 1

// 2 3

// 4 5 6

// 7 8 9 10

// 11 12 13 14 15

// Print the pattern in the function given to you.

// Example 1

// Input: n = 4

class Solution {
  pattern13(n) {
    let num = 1;
    for (let i = 1; i <= n; i++) {
      let row = "";
      for (let j = 1; j <= i; j++) {
        row += num + " ";
        num++;
      }
      console.log(row);
    }
  }
}
const solution = new Solution();
solution.pattern13(4);
solution.pattern13(5);
// solution.pattern13(10);
// solution.pattern13(100);
