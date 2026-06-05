// Given an integer n. You need to recreate the pattern given below for any value of N. Let's say for N = 5, the pattern should look like as below:

// 1

// 0 1

// 1 0 1

// 0 1 0 1

// 1 0 1 0 1

// Print the pattern in the function given to you.

// Example 1

// Input: n = 4

class Solution {
  pattern11(n) {
    for (let i = 0; i < n; i++) {
      let row = "";
      for (let j = 0; j <= i; j++) {
        if ((i + j) % 2 === 0) {
          row += "1 ";
        } else {
          row += "0 ";
        }
      }
      console.log(row);
    }
  }
}
const solution = new Solution();
solution.pattern11(4);
solution.pattern11(5);
// solution.pattern11(10);
// solution.pattern11(100);
