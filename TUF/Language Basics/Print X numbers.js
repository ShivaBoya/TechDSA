// Print X N numbers of times
// 100
// Easy
// Companies
// Given two integers X and N, print the value X on the screen N times. Move to the next line after printing, even if N = 0.


// Examples:
// Input: X = 7, N = 5

// Output: 7 7 7 7 7

// Input: X = 15, N = 1

// Output: 15

// Input: X = -5, N = 4

// Output:
// -5 -5 -5 -5
class Solution {
    printX(X, N) {
       let str = ""
       for(let i=0; i<N; i++){
        str += X + " "
       } 
       console.log(str)
    } 
}