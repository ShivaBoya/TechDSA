// Check if the Number is Armstrong
// 100
// Easy
// Companies
// You are given an integer n. You need to check whether it is an armstrong number or not. Return true if it is an armstrong number, otherwise return false.



// An armstrong number is a number which is equal to the sum of the digits of the number, raised to the power of the number of digits.


// Examples:
// Input: n = 153

// Output: true

// Explanation: Number of digits : 3.

// 1 ^ 3 + 5 ^ 3 + 3 ^ 3 = 1 + 125 + 27 = 153.

// Therefore, it is an Armstrong number.

// Input: n = 12

// Output: false

// Explanation: Number of digits : 2.

// 1 ^ 2 + 2 ^ 2 = 1 + 4 = 5.

// Therefore, it is not an Armstrong number.

// Input: n = 370

// Output:
// true
class Solution {
    /* Function to count the 
    number of digits in N */
    countDigit(n) {
        let count = Math.floor(Math.log10(n)) + 1;
        return count;
    }

    /* Function to find whether the
    number is Armstrong or not */
    isArmstrong(n) {
        
        // Store the count of digits
        let count = this.countDigit(n);
        
        // Variable to store the sum
        let sum = 0;
        
        // Variable to store the copy
        let copy = n;
        
        /* Iterate through each
        digit of the number */
        while (n > 0) {
            
            // Extract the last digit
            let lastDigit = n % 10;
            
            // Update sum
            sum += Math.pow(lastDigit, count);
            
            /* Remove the last digit
             from the number */
            n = Math.floor(n / 10);
        }
        
        /* Check if the sum of digits raised to the
        power of k equals the original number */
        if (sum == copy) return true;
        return false;
    }
}

// Main function
let n = 153;

// Creating an instance of 
// Solution class
let sol = new Solution();

/* Function call to find whether the
 given number is Armstrong or not */
let ans = sol.isArmstrong(n);

if (ans) {
    console.log(`${n} is an Armstrong number.`);
} else {
    console.log(`${n} is not an Armstrong number.`);
}
