// Given an integer n. You need to recreate the pattern given below for any value of N. Let's say for N = 5, the pattern should look like as below:

// 1

// 12

// 123

// 1234

// 12345

// Print the pattern in the function given to you.

// Example 1

// Input: n = 4

class Solution {
  pattern3(n) {
    for (let i = 1; i <= n; i++) {
      let row = "";
      for (let j = 1; j <= i; j++) {
        row += j;
      }
      console.log(row);
    }
  }
}

const solution = new Solution();
solution.pattern3(4);
solution.pattern3(5);
solution.pattern3(10);
solution.pattern3(100);
