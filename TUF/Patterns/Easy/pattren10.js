// Pattern 10
// 100
// Easy
// Companies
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
class Solution {
    pattern10(n) {
 
        for(let i = 0; i<n; i++){
            for(let j = 0; j<i+1; j++){
                process.stdout.write("*")
            }
            console.log()
        }
         for(let i = 0; i<n-1; i++){
            for(let j = 0; j<n-i-1; j++){
                process.stdout.write("*")
            }
            console.log()
        }

    }
}