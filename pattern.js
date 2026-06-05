// Given an integer n. You need to recreate the pattern given below for any value of N. Let's say for N = 5, the pattern should look like as below:

// *****

// *****

// *****

// *****

// *****

// Print the pattern in the function given to you.

// Example 1

// Input: n = 4

// Output:

class Solution {
  pattern1(n) {
    for (var i = 0; i < n; i++) {
      let row = "";
      for (var j = 0; j < n; j++) {
        row += "*";
      }
      console.log(row);
    }
  }
}
const solution = new Solution();
solution.pattern1(4);
solution.pattern1(5);
solution.pattern1(10);
solution.pattern1(100);
