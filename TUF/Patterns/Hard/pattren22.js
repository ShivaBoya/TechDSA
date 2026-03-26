// Pattern 22
// 100
// Medium
// Companies
// Given an integer n. You need to recreate the pattern given below for any value of N. Let's say for N = 5, the pattern should look like as below:



// 5 5 5 5 5 5 5 5 5 
// 5 4 4 4 4 4 4 4 5 
// 5 4 3 3 3 3 3 4 5 
// 5 4 3 2 2 2 3 4 5 
// 5 4 3 2 1 2 3 4 5 
// 5 4 3 2 2 2 3 4 5 
// 5 4 3 3 3 3 3 4 5 
// 5 4 4 4 4 4 4 4 5 
// 5 5 5 5 5 5 5 5 5


// Print the pattern in the function given to you.
class Solution {
    // Function to print pattern22
    pattern22(n) {
        // Outer loop for the rows
        for (let i = 0; i < 2 * n - 1; i++) {
            // Inner loop for the columns
            for (let j = 0; j < 2 * n - 1; j++) {
                
                /* Initialising the top, down, left
                and right indices of a cell*/
                let top = i;
                let left = j;
                let right = (2 * n - 2) - j;
                let bottom = (2 * n - 2) - i;
                
                /* Minimum of 4 directions and then we 
                subtract from n because previously we 
                would get a pattern whose border has 0's, 
                but we want with border n's and then
                decreasing inside.*/
                process.stdout.write((n - Math.min(Math.min(top, bottom), Math.min(left, right))) + " ");
            }
            // Move to the next row
            console.log();
        }
    }
}
let N = 5;

//Create an instance of Solution class
let sol = new Solution();

sol.pattern22(N);
