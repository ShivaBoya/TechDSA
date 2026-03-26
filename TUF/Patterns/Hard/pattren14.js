// Pattern 14
// 100
// Easy
// Companies
// Given an integer n. You need to recreate the pattern given below for any value of N. Let's say for N = 5, the pattern should look like as below:



// A

// AB

// ABC

// ABCD

// ABCDE



// Print the pattern in the function given to you.
class Solution {
    pattern14(n) {

        for(let i = 0; i<n; i++){
            let char = "A"
            let temp = ""
            for(let j =0; j<=i; j++){
                temp+= String.fromCharCode(char.charCodeAt(0)+j)
                
            }
            console.log(temp)
        }

    }
}