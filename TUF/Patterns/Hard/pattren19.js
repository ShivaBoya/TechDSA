// Pattern 19
// 100
// Easy
// Companies
// Given an integer n. You need to recreate the pattern given below for any value of N. Let's say for N = 5, the pattern should look like as below:



// **********
// ****  ****
// ***    ***
// **      **
// *        *
// *        *
// **      **
// ***    ***
// ****  ****
// **********
class Solution {
    // Function to print pattern19
    pattern19(n) {
        // Print the upper half pattern
        
        // Store the initial spaces.
        let iniS = 0;
        
        for (let i = 0; i < n; i++) {
            // Printing the stars in the row.
            for (let j = 1; j <= n - i; j++) {
                process.stdout.write("*");
            }
            
            // Printing the spaces in the row.
            for (let j = 0; j < iniS; j++) {
                process.stdout.write(" ");
            }
            
            // Printing the stars in the row.
            for (let j = 1; j <= n - i; j++) {
                process.stdout.write("*");
            }
            
            /* The spaces increase by 2 
            every time we hit a new row. */
            iniS += 2;
            
            // Give a line break for a new row.
            console.log();
        }
        
        // Print the lower half pattern
        
        // Store the initial spaces.
        iniS = 2 * n - 2;
        
        for (let i = 1; i <= n; i++) {
            // Printing the stars in the row.
            for (let j = 1; j <= i; j++) {
                process.stdout.write("*");
            }
            
            // Printing the spaces in the row.
            for (let j = 0; j < iniS; j++) {
                process.stdout.write(" ");
            }
            
            // Printing the stars in the row.
            for (let j = 1; j <= i; j++) {
                process.stdout.write("*");
            }
            
            /* The spaces decrease by 2 
            every time we hit a new row. */
            iniS -= 2;
            
            // Give a line break for a new row.
            console.log();
        }
    }
}
let N = 5;

//Create an instance of Solution class
let sol = new Solution();

sol.pattern19(N);
