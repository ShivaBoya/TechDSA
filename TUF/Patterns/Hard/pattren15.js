// Pattern 15
// 100
// Easy
// Companies
// Given an integer n. You need to recreate the pattern given below for any value of N. Let's say for N = 5, the pattern should look like as below:



// ABCDE

// ABCD

// ABC

// AB

// A



// Print the pattern in the function given to you.
class Solution {
    pattern15(n) {

        for(let i =0; i<n; i++){
            let ch = "A"
            let s = 0
            let temp = ""
            for(let j = n-i-1; j>=0; j--){
                temp+= String.fromCharCode(ch.charCodeAt(0)+s)
                s++

            }
            console.log(temp)
        }

    }
}