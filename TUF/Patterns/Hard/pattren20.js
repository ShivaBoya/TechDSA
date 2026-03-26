// Pattern 20
// 100
// Medium
// Companies
// Given an integer n. You need to recreate the pattern given below for any value of N. Let's say for N = 5, the pattern should look like as below:



// *        *
// **      **
// ***    ***
// ****  ****
// **********
// ****  ****
// ***    ***
// **      **
// *        *


// Print the pattern in the function given to you.
class Solution {
    // Function to print pattern20
    pattern20(n) {
        // Initialising the spaces.
        let spaces = 2 * n - 2;
        
        // Outer loop to print the row.
        for(let i = 1; i <= 2 * n - 1; i++){
            // Stars for first half
            let stars = i;
            
            // Stars for the second half.
            if(i > n) stars = 2 * n - i;
            
            // For printing the stars
            process.stdout.write("*".repeat(stars));
            
            // For printing the spaces
            process.stdout.write(" ".repeat(spaces));
            
            // For printing the stars
            process.stdout.write("*".repeat(stars));
            
            // Give a line break for new row.
            console.log();
            
            if(i < n) spaces -= 2;
            else spaces += 2;
        }
    }
}
let N = 5;

//Create an instance of Solution class
let sol = new Solution();

sol.pattern20(N);
