// Divide two numbers without multiplication and division
// 100
// Medium
// Companies
// Hint
// IFQ
// Given the two integers, dividend and divisor. Divide without using the mod, division, or multiplication operators and return the quotient.



// The fractional portion of the integer division should be lost as it truncates toward zero.

// As an illustration, 8.345 and -2.7335 would be reduced to 8 and -2 respectively.



// Note: Assume we are dealing with an environment that could only store integers within the 32-bit signed integer range: [−231, 231 − 1]. For this problem, if the quotient is strictly greater than 231 - 1, then return 231 - 1, and if the quotient is strictly less than -231, then return -231.


// Examples:
// Input : Dividend = 10 , Divisor = 3

// Output : 3

// Explanation : 10/3 = 3.33 , truncated to 3.

// Input : Dividend = 7 , Divisor = -3

// Output : -2

// Explanation : 7/-3 = -2.33 , truncated to -2.

// Input : Dividend = 7 , Divisor = 2

// Output:
// 3
// 4
// 2
// 5

// Submit
// Constraints:
// -231 <= dividend , divisor <= 231 - 1
// divisor != 0

// Hint 1
// Instead of repeatedly subtracting the divisor, double its value using bitwise left shifts (divisor << k). Determine the largest multiple of the divisor that can be subtracted from the dividend without making it negative. Subtract this value and repeat until the remainder is less than the divisor.

// Hint 2
// Determine the sign of the result by checking if the dividend and divisor have the same sign. Use sign = 1 if they do, otherwise sign = -1. Convert both numbers to their absolute values for computation.




//Brute

https://static.takeuforward.org/premium/Bit%20Manipulation/Problems/Divide%20two%20numbers%20without%20multiplication%20and%20division/-MtYIAs1J

class Solution {
    /* Function to divide two numbers
    without multiplication and division */
    divide(dividend, divisor) {
        
        // Base case
        if (dividend === divisor) return 1;
        if (dividend === -Math.pow(2, 31) && divisor === -1) return Math.pow(2, 31) - 1;
        if (divisor === 1) return dividend;
        
        // Variable to store the sign of result
        let isPositive = true;
        
        // Updating the sign of quotient
        if (dividend >= 0 && divisor < 0) 
            isPositive = false;
        else if (dividend < 0 && divisor > 0)
            isPositive = false;
            
        // Storing absolute dividend & divisor
        let n = Math.abs(dividend);
        let d = Math.abs(divisor);
        
        // Variable to store the answer and sum
        let ans = 0, sum = 0;
        
        /* Looping while sum added to divisor is
        less than or equal to divisor */
        while (sum + d <= n) {
            
            // Increment the count
            ans++;
            // Update the sum
            sum += d;
        }
        
        // Handling overflowing condition
        if (ans > 2147483647 && isPositive) 
            return 2147483647;
        if (ans > 2147483647 && !isPositive)
            return -2147483648;
        
        /* Returning the quotient 
        with proper sign */
        return isPositive ? ans : -1 * ans;
    }
}

// Driver code
let dividend = 10, divisor = 3;

/* Creating an instance of 
Solution class */
let sol = new Solution();

/* Function call to divide two numbers
without multiplication and division */
let ans = sol.divide(dividend, divisor);

console.log(`The result of dividing ${dividend} and ${divisor} is ${ans}`);


//Optimal

https://static.takeuforward.org/premium/Bit%20Manipulation/Problems/Divide%20two%20numbers%20without%20multiplication%20and%20division/illustration-j3_G7Ou3

class Solution {
    /* Function to divide two numbers
    without multiplication and division */
    divide(dividend, divisor) {
        
        // Edge cases
        if (dividend === divisor) return 1;
        if (dividend === -Math.pow(2, 31) && divisor === -1) return Math.pow(2, 31) - 1;
        if (divisor === 1) return dividend;
        
        // Variable to store the sign of result
        let isPositive = true;
        
        // Updating the sign of quotient
        if (dividend >= 0 && divisor < 0)
            isPositive = false;
        else if (dividend <= 0 && divisor > 0)
            isPositive = false;
        
        // Storing absolute dividend & divisor
        let n = Math.abs(dividend);
        let d = Math.abs(divisor);
        
        // Variable to store the answer
        let ans = 0;
        
        /* Looping while dividend is 
        greater than equal to divisor */
        while (n >= d) {
            let count = 0;
            
            /* Finding the required 
            largest power of 2 */
            while (n >= (d << (count + 1))) {
                count++;
            }
            
            // Updating the answer & dividend
            ans += (1 << count);
            n -= d * (1 << count);
        }
        
        // Handling overflowing condition
        if (ans === (1 << 31) && isPositive)
            return Math.pow(2, 31) - 1;
        if (ans === (1 << 31) && !isPositive)
            return -Math.pow(2, 31);
        
        /* Returning the quotient 
        with proper sign */
        return isPositive ? ans : -1 * ans;
    }
}

// Driver code
let dividend = 10, divisor = 3;

/* Creating an instance of 
Solution class */
let sol = new Solution();

/* Function call to divide two numbers
without multiplication and division */
let ans = sol.divide(dividend, divisor);

console.log(`The result of dividing ${dividend} and ${divisor} is ${ans}`);
