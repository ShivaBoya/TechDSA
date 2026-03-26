// Pattern 17
// 100
// Easy
// Companies
// Given an integer n. You need to recreate the pattern given below for any value of N. Let's say for N = 5, the pattern should look like as below:



//     A
//    ABA
//   ABCBA
//  ABCDCBA
// ABCDEDCBA


// Print the pattern in the function given to you.
class Solution {
    pattern17(n) {
        
        for(let i = 0; i<n; i++){
            let char = 65
            let val = 65 
            let result = ""
            // for(let j = 0; j<i+1; j++){
           for(let k = n-i-1; k>0; k--){
                 result += " "
           }
                for(let l = 0; l<i+1; l++){
                    result += String.fromCharCode(char)
                    char++
                }
                char -=2
                for(let l = 0; l<i; l++){
                    result += String.fromCharCode(char)
                    char--
                }
            
            console.log(result)
        }
        
    }
}