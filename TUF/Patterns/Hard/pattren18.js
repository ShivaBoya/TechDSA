// Pattern 18
// 100
// Easy
// Companies
// Given an integer n. You need to recreate the pattern given below for any value of N. Let's say for N = 5, the pattern should look like as below:



// E 

// D E 

// C D E 

// B C D E 

// A B C D E



// Print the pattern in the function given to you.
class Solution {
    pattern18(n) {
        
        for(let i = 0; i<n; i++){
           
            let str  = ""
             let char = 65 + n - 1 - i
           
            for(let j = 0; j <= i; j++){
                str += String.fromCharCode(char+j) +" "
                
            }
            
            console.log(str)
        }

    }
}