// Find square root of a number
// 100
// Medium
// Companies
// Hint
// IFQ
// Given a positive integer n. Find and return its square root. If n is not a perfect square, then return the floor value of sqrt(n).


// Examples:
// Input: n = 36

// Output: 6

// Explanation: 6 is the square root of 36.

// Input: n = 28

// Output: 5

// Explanation: The square root of 28 is approximately 5.292. So, the floor value will be 5.

// Input: n=50

// Output:
// 50
// 8
// 7
// 1

// Submit
// Constraints:
//  0 <= n <= 231 - 1

// Similar Problems

// Hint 1
// The goal is to calculate the integer square root of n, which is the largest integer x such that x2≤n. This can be efficiently solved using binary search as the square root function is monotonic (increases steadily).

// Hint 2
// "Use binary search to find x between 0 and n. At each step, calculate the middle value (mid) and its square (mid^2): If mid^2 == n, you’ve found the square root. If mid^2 < n, adjust low = mid + 1 to move right. If mid^2 > n, adjust high = mid - 1 to move left."

//Linear Search 
class Solution {
    /* Function to compute the floor of
       square root of a given integer */
    floorSqrt(n) {
        let ans = 0;
        
        // Linear search in the answer space
        for (let i = 1; i <= n; i++) {
            let val = i * i;
            
            // Check if val is less than or equal to n
            if (val <= n) {
                // Update ans to current value of i
                ans = i; 
            } 
            else {
                break; 
            }
        }
        
        // Return the computed floor of square root
        return ans;
    }
}

// Main function to test the floorSqrt method
let n = 28;

// Create an object of the Solution class
let sol = new Solution();

let ans = sol.floorSqrt(n); 


// Print the result
console.log(`The floor of square root of ${n} is: ${ans}`);




//Binary search
https://static.takeuforward.org/premium/Binary%20Search/On%20answers/Find%20square%20root%20of%20a%20number/illustration-N-gPWv2z




class Solution {
    /* Function to compute the floor of
       square root of a given integer */
    floorSqrt(n) {
        let low = 1, high = n;
        
        // Binary search on the answer space
        while (low <= high) {
            let mid = Math.floor((low + high) / 2);
            let val = mid * mid;
            
            // Check if val is less than or equal to n
            if (val <= n) {
                // Move to the right part
                low = mid + 1;
            } else {
                // Move to the left part
                high = mid - 1;
            }
        }
        
        // Return the floor of square root
        return high;
    }
}

// Main function to test the solution
let n = 28;

// Create an object of the Solution class
let sol = new Solution();

let ans = sol.floorSqrt(n);

// Print the result
console.log(`The floor of square root of ${n} is: ${ans}`);
