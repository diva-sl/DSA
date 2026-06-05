// Given an integer n. You need to recreate the pattern given below for any value of N. Let's say for N = 5, the pattern should look like as below:

// 1

// 22

// 333

// 4444

// 55555

// Print the pattern in the function given to you.

// Example 1

// Input: n = 4

class Solution {
  pattern4(n) {
    for (let i = 1; i <= n; i++) {
      let row = "";
      for (let j = 1; j <= i; j++) {
        row += i;
      }
      console.log(row);
    }
  }
}

const solution = new Solution();
solution.pattern4(4);
solution.pattern4(5);
solution.pattern4(10);
solution.pattern4(100);
