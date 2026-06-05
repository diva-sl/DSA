// Pattern 10
// Subscribe to TUF+

// Hints
// Company
// Given an integer n. You need to recreate the pattern given below for any value of N. Let's say for N = 5, the pattern should look like as below:

// *

// **

// ***

// ****

// *****

// ****

// ***

// **

// *

// Print the pattern in the function given to you.

// Example 1

// Input: n = 4

// Pattern 9
// Subscribe to TUF+

// Hints
// Company
// Given an integer n. You need to recreate the pattern given below for any value of N. Let's say for N = 5, the pattern should look like as below:

//     *
//    ***
//   *****
//  *******
// *********
// *********
//  *******
//   *****
//    ***
//     *

// Print the pattern in the function given to you.

// Example 1

// Input: n = 4
class Solution {
  pattern10(n) {
    // Upper Pyramid
    for (let i = 0; i < n; i++) {
      let row = "";

      for (let j = 0; j < i + 1; j++) {
        row += "*";
      }

      console.log(row);
    }

    // Lower Pyramid
    for (let i = 1; i < n; i++) {
      let row = "";

      for (let j = 0; j < n - i; j++) {
        row += "*";
      }

      console.log(row);
    }
  }
}
const solution = new Solution();
solution.pattern10(4);
solution.pattern10(5);
// solution.pattern10(10);
// solution.pattern10(100);
