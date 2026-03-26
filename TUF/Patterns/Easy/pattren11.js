// Pattern 11
// 100
// Easy
// Companies
// Given an integer n. You need to recreate the pattern given below for any value of N. Let's say for N = 5, the pattern should look like as below:



// 1 

// 0 1 

// 1 0 1 

// 0 1 0 1 

// 1 0 1 0 1



// Print the pattern in the function given to you.
class Solution {
    pattern11(n) {
        let start = 1

        for(let i = 0; i<n; i++){
           
            if(i%2===0) start =1;
            else start = 0 
            let row = "" 
            for(let j = 0; j<=i; j++){
                row += start+" "
                start = 1-start
            }
            console.log(row)
        }

    }
}