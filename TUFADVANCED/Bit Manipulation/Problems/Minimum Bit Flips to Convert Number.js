// Minimum Bit Flips to Convert Number
// 100
// Medium
// Companies
// Hint
// IFQ
// Given two integers start and goal. Flip the minimum number of bits of start integer to convert it into goal integer.



// A bits flip in the number val is to choose any bit in binary representation of val and flipping it from either 0 to 1 or 1 to 0.


// Examples:
// Input : start = 10 , goal = 7

// Output : 3

// Explanation : The binary representation of 10 is "1010".

// The binary representation of 7 is "111".

// If we flip the underlined bits in binary representation of 10 then we will obtain our goal.

// Input : start = 3 , goal = 4

// Output : 3

// Explanation : The binary representation of 3 is "011".

// The binary representation of 4 is "100".

// So if we flip all the three bits of 3 then we will reach our goal number.

// Input : start = 1 , goal = 7

// Output:
// 3
// 2
// 4
// 1

// Submit
// Constraints:
// 1 <= start , end <= 109

// Hint 1
// To convert start to goal, XOR the two integers. The result of XOR will have 1s at all the bit positions where start and goal differ.

// Hint 2
// "Count the number of 1s in the XOR result. Each 1 corresponds to a bit that needs to be flipped to convert start into goal. This count gives the minimum number of bit flips required. "
https://static.takeuforward.org/premium/Bit%20Manipulation/Problems/Minimum%20Bit%20Flips%20to%20Convert%20Number/1.png-EYa5Xnbc
https://static.takeuforward.org/premium/Bit%20Manipulation/Problems/Minimum%20Bit%20Flips%20to%20Convert%20Number/2.png-3V3jGFPt
https://static.takeuforward.org/premium/Bit%20Manipulation/Problems/Minimum%20Bit%20Flips%20to%20Convert%20Number/3.png-ideg60uu
https://static.takeuforward.org/premium/Bit%20Manipulation/Problems/Minimum%20Bit%20Flips%20to%20Convert%20Number/4.png-IYUIvBCQ

class Solution {
    /* Function to get the minimum
     bit flips to convert number */
    minBitsFlip(start, goal) {
        
        /* Variable to store bits that
        are different in both numbers */
        let num = start ^ goal;
        
        /* Variable to count 
        number of set bits */
        let count = 0;

        for (let i = 0; i < 32; i++) {
            /* Update count if the 
            rightmost bit is set */
            count += (num & 1);
            
            /* Shift the number every 
            time by 1 place */
            num = num >> 1;
        }
        return count;
    }
}

// Main function
const start = 10, goal = 7;

/* Creating an instance of 
Solution class */
const sol = new Solution();

/* Function call to get the minimum
 bit flips to convert number */
const ans = sol.minBitsFlip(start, goal);

console.log("The minimum bit flips to convert number is:", ans);
