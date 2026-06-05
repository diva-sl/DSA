// Pattern 2
// Subscribe to TUF+

// Hints
// Company
// Given an integer n. You need to recreate the pattern given below for any value of N. Let's say for N = 5, the pattern should look like as below:

// *

// **

// ***

// ****

// *****

// Print the pattern in the function given to you.

// Example 1

// Input: n = 4
class Solution {
  pattern2(n) {
    for (let i = 0; i < n; i++) {
      let row = "";
      for (let j = 0; j <= i; j++) {
        row += "*";
      }
      console.log(row);
    }
  }
}

const solution = new Solution();
solution.pattern2(4);
solution.pattern2(5);
solution.pattern2(10);
solution.pattern2(100);
