// Given an integer n. You need to recreate the pattern given below for any value of N. Let's say for N = 5, the pattern should look like as below:

//     *
//    ***
//   *****
//  *******
// *********

// Print the pattern in the function given to you.

// Example 1

// Input: n = 4
class Solution {
  pattern7(n) {
    for (let i = 0; i < n; i++) {
      let row = "";
      for (let j = 0; j < n - i - 1; j++) {
        row += " ";
      }
      for (let k = 0; k < 2 * i + 1; k++) {
        row += "*";
      }
      console.log(row);
    }
  }
}
const solution = new Solution();
solution.pattern7(4);
solution.pattern7(5);
solution.pattern7(10);
solution.pattern7(100);
