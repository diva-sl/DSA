// Pattern 6
// Subscribe to TUF+

// Hints
// Company
// Given an integer n. You need to recreate the pattern given below for any value of N. Let's say for N = 5, the pattern should look like as below:

// 12345

// 1234

// 123

// 12

// 1

// Print the pattern in the function given to you.

// Example 1

// Input: n = 4
class Solution {
  pattern6(n) {
    for (let i = 1; i <= n; i++) {
      let row = "";
      for (let j = 1; j <= n - i + 1; j++) {
        row += j;
      }
      console.log(row);
    }
  }
}
const solution = new Solution();
solution.pattern6(4);
solution.pattern6(5);
solution.pattern6(10);
solution.pattern6(100);
