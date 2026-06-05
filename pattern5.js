// Given an integer n. You need to recreate the pattern given below for any value of N. Let's say for N = 5, the pattern should look like as below:

// *****

// ****

// ***

// **

// *

// Print the pattern in the function given to you.

// Example 1

// Input: n = 4

class Solution {
  pattern5(n) {
    for (let i = 1; i <= n; i++) {
      let row = "";
      for (let j = 0; j < n - i + 1; j++) {
        row += "*";
      }
      console.log(row);
    }
  }
}

const solution = new Solution();
solution.pattern5(4);
solution.pattern5(5);
solution.pattern5(10);
solution.pattern5(100);
