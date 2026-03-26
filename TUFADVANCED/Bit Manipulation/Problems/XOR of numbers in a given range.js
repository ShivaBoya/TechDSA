// XOR of numbers in a given range
// 100
// Medium
// Companies
// Hint
// IFQ
// Given two integers L and R. Find the XOR of the elements in the range [L , R].


// Examples:
// Input : L = 3 , R = 5

// Output : 2

// Explanation : answer = (3 ^ 4 ^ 5) = 2.

// Input : L = 1, R = 3

// Output : 0

// Explanation : answer = (1 ^ 2 ^ 3) = 0.

// Input : L = 4, R = 10

// Output:
// 10
// 4
// 11
// 8

// Submit
// Constraints:
// 1 <= L <= R <= 109

// Hint 1
// The XOR of numbers from L to R can be computed using the cumulative XOR from 0 to R and 0 to L−1. This is because XOR(L to R)=XOR(0 to R)⊕XOR(0 to L−1).

// Hint 2
// Compute XOR(L to R) as f(R)⊕f(L-1), where f(N) is the XOR of numbers from 0 to N based on the modulo 4 pattern.





//Brute

https://static.takeuforward.org/premium/Bit%20Manipulation/Problems/XOR%20of%20numbers%20in%20a%20given%20range/-_y_nnmRF

class Solution {
    
    /* Function to find the XOR 
    of numbers from L to R */
    findRangeXOR(l, r) {
        
        // To store the XOR of numbers
        let ans = 0;
        
        // XOR all the numbers
        for (let i = l; i <= r; i++) {
            ans ^= i;
        }
        
        // Return the result
        return ans;
    }
}

const main = () => {
    const l = 3, r = 5;
    
    /* Creating an instance of 
    Solution class */
    const sol = new Solution();
    
    /* Function call to get the
    XOR of numbers from L to R */
    const ans = sol.findRangeXOR(l, r);
    
    console.log(`The XOR of numbers from ${l} to ${r} is: ${ans}`);
};

main();


// Complexity Analysis:
// Time Complexity: O(N) Traversing through all the numbers take O(N) time.

// Space Complexity: O(1) Using only a couple of variables, i.e., constant space.


//Optimal

https://static.takeuforward.org/premium/Bit%20Manipulation/Problems/XOR%20of%20numbers%20in%20a%20given%20range/illustration-YCkJsAjW

class Solution {
    /* Function to find the XOR 
    of numbers from 1 to n */
    XORtillN(n) {
        if (n % 4 === 1) return 1;
        if (n % 4 === 2) return n + 1;
        if (n % 4 === 3) return 0;
        return n;
    }
    
    /* Function to find the XOR 
    of numbers from L to R */
    findRangeXOR(l, r) {
        return this.XORtillN(l - 1) ^ this.XORtillN(r);
    }
}

const l = 3, r = 5;

/* Creating an instance of 
Solution class */
const sol = new Solution();

/* Function call to get the
XOR of numbers from L to R */
const ans = sol.findRangeXOR(l, r);

console.log(`The XOR of numbers from ${l} to ${r} is: ${ans}`);
