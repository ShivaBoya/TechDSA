// Pow(x,n)
// 100
// Easy
// Companies
// Hint
// IFQ
// Implement the power function pow(x, n) , which calculates the x raised to n i.e. xn.


// Examples:
// Input : x = 2.0000 , n = 10

// Output : 1024.0000

// Explanation : Answer = 2^10 => 1024.

// Input : x = 2.0000 , n = -2

// Output : 0.2500

// Explanation : Answer = 2^(-2) = 1/4 => 0.25.

// Input : x = 2.5000 , n = 2

// Output:
// 6.50
// 6.25
// 7.25
// 7.50

// Submit
// Constraints:
// -100.0 <= x <= 100.0
// -231 <= n <= 231 - 1
// -104 <= xn <= 104
// Either x is not zero or n>0.
// n is an integer.

// Hint 1
// Use Exponentiation by Squaring, which reduces the time complexity to O(logn)

// Hint 2
// "Iterative: Avoids stack overflow and is more memory-efficient (O(1) space). Recursive: Cleaner and simpler code, but uses O(logn) space due to recursion."




//Brute
https://static.takeuforward.org/premium/Recursion/Implementation%20Problems/Pow(x,n)/1.png-_NZDktdo
https://static.takeuforward.org/premium/Recursion/Implementation%20Problems/Pow(x,n)/2.png-W76fA52x
https://static.takeuforward.org/premium/Recursion/Implementation%20Problems/Pow(x,n)/3.png-M5dXbAXZ
https://static.takeuforward.org/premium/Recursion/Implementation%20Problems/Pow(x,n)/4.png-PsB4-KwU
https://static.takeuforward.org/premium/Recursion/Implementation%20Problems/Pow(x,n)/5.png-J7qnTtar



class Solution {
    myPow(x, n) {
        // Base case: any number to the power of 0 is 1
        if (n === 0 || x === 1.0) return 1;
        
        let temp = n; // to avoid integer overflow
        
        // Handle negative exponents
        if (n < 0) {
            x = 1 / x;
            temp = -n;
        }

        let ans = 1;

        for (let i = 0; i < temp; i++) {
            // Multiply ans by x for n times
            ans *= x;
        }
        return ans;
    }
}

function main() {
    const sol = new Solution();
    // Output: 1024.0000
    console.log(sol.myPow(2.0000, 10).toFixed(4));
    // Output: 0.2500
    console.log(sol.myPow(2.0000, -2).toFixed(4));
}

main();


// Complexity Analysis
// Time Complexity: O(n), where n is the exponent. The loop runs n times to compute the power.

// Space Complexity: O(1), as the algorithm uses a constant amount of extra space regardless of the input size.





//Optimal


https://static.takeuforward.org/premium/Recursion/Implementation%20Problems/Pow(x,n)/-7wdX8ne3




class Solution {
    power(x, n) {
        // Base case: anything raised to 0 is 1
        if (n === 0) return 1.0;
        
        // Base case: anything raised to 1 is itself
        if (n === 1) return x;
        
        // If 'n' is even
        if (n % 2 === 0) {
            // Recursive call: x * x, n / 2
            return this.power(x * x, Math.floor(n / 2));
        }
        
        // If 'n' is odd
        // Recursive call: x * power(x, n - 1)
        return x * this.power(x, n - 1);
    }
    
    myPow(x, n) {
        // If 'n' is negative
        if (n < 0) {
            // Calculate the power of -n and take reciprocal
            return 1.0 / this.power(x, -n);
        }
        
        // If 'n' is non-negative
        return this.power(x, n);
    }
}

// Example usage
const sol = new Solution();
const x = 2.0;
const n = 10;

// Calculate x raised to n
const result = sol.myPow(x, n);

// Print the result
console.log(`${x}^${n} = ${result}`);



// Complexity Analysis
// Time Complexity : The time complexity is O(log N) due to the halving of n in the even case and linear reduction in the odd case.

// Space Complexity :The space complexity is O(log n) because of the recursive call stack depth.