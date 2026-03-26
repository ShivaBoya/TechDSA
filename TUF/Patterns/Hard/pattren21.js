// Pattern 21
// 100
// Medium
// Companies
// Given an integer n. You need to recreate the pattern given below for any value of N. Let's say for N = 5, the pattern should look like as below:



// *****
// *   *
// *   *
// *   *
// *****


// Print the pattern in the function given to you.
class Solution {
    // Function to print pattern21
    pattern21(n) {
        // Outer loop for the rows.
        for(let i = 0; i < n; i++){
            
            /* Inner loop for printing 
            the stars at borders only.*/
            for(let j = 0; j < n; j++){
                
                if(i === 0 || j === 0 || i === n-1 || j === n-1)
                    process.stdout.write("*");
                else
                    process.stdout.write(" ");
            }
            // Move to the next row.
            console.log();
        }
    }
}
let N = 5;

//Create an instance of Solution class
let sol = new Solution();

sol.pattern21(N);
