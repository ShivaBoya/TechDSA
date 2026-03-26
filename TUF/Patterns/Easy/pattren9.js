// Pattern 9
// 100
// Easy
// Companies
// Given an integer n. You need to recreate the pattern given below for any value of N. Let's say for N = 5, the pattern should look like as below:



//     * 
//    ***
//   *****
//  *******
// *********
// *********
//  *******
//   *****
//    ***
//     *


// Print the pattern in the function given to you.
class Solution {
    pattern9(n) {

        for(let i = 1; i<=n; i++){
            for(let j = 0; j<n-i; j++){
                process.stdout.write(" ")
            }

            for(let j = 0; j<i*2-1; j++){
                process.stdout.write("*")
            }
            console.log()
        }


        for(let i = 0; i<n; i++){
            for(let j = 0; j<i; j++){
                process.stdout.write(" ")
            }

            for(let j = 0; j<n*2-i*2-1; j++){
                process.stdout.write("*")
            }
            console.log()
        }

    }
}