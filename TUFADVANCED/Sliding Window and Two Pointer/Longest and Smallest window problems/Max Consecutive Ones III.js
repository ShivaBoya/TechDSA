// Max Consecutive Ones III
// 100
// Hard
// Companies
// Hint
// IFQ
// Given a binary array nums and an integer k, flip at most k 0's.

// Return the maximum number of consecutive 1's after performing the flipping operation.


// Examples:
// Input : nums = [1, 1, 1, 0, 0, 0, 1, 1, 1, 1, 0] , k = 3

// Output : 10

// Explanation : The maximum number of consecutive 1's are obtained only if we flip the 0's present at position 3, 4, 5 (0 base indexing).

// The array after flipping becomes [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0].

// The number of consecutive 1's is 10.

// Input : nums = [0, 0, 1, 1, 1, 0, 1, 1, 1, 0, 0, 0, 0, 1, 1, 1, 1] , k = 3

// Output : 9

// Explanation : The underlines 1's are obtained by flipping 0's in the new array.

// [1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0, 1, 1, 1, 1].

// The number of consecutive 1's is 9.

// Input : nums = [1, 1, 0, 0, 1] , k = 3

// Output:
// 3
// 2
// 4
// 5

// Submit
// Constraints:
// 1 <= nums.length <= 105
// 0 <= nums[i] <= 1
// 0 <= k <= nums.length

// Similar Problems

// Hint 1
// "Use a sliding window to maintain a range of elements where at most k 0s are flipped into 1s. Keep a counter for the number of 0s in the current window. When the counter exceeds k, move the left pointer forward while decrementing the count of 0s if the leftmost element is 0."

// Hint 2
// "At each step, calculate the length of the current valid window as right−left+1. Update the maximum length whenever a larger valid window is found. "




//Brute
class Solution {
    /*Function to find the length of the
      longest substring with at most k zeros*/
    longestOnes(nums, k) {
        // Length of the input array
        let n = nums.length;
        
        // Maximum length of the substring
        let maxLen = 0;
        
        /* Variable to count the number
        of zeros in the current window */
        let zeros = 0;
        
        /* Iterate through all possible 
        starting points of the substring */
        for (let i = 0; i < n; i++) {
            zeros = 0;
            
            /* Expand the window from starting
            point i to the end of the array */
            for (let j = i; j < n; j++) {
                if (nums[j] === 0) {
                    
                    /* Increment zeros count 
                    when encountering a zero */
                    zeros++;
                }
                
                /* If zeros count is within the 
                allowed limit (k), update maxLen */
                if (zeros <= k) {
                    
                    // Calculate the length of substring
                    let len = j - i + 1;
                    maxLen = Math.max(maxLen, len);
                } else break;
            }
        }
        
        // Return the maximum length
        return maxLen;
    }
}

function main() {
    let input = [1, 1, 1, 0, 0, 0, 1, 1, 1, 1, 0];
    let k = 2;
    
    // Create an instance of Solution class
    let sol = new Solution();
    
    let length = sol.longestOnes(input, k);
    
    // Print the result
    console.log(`Length of longest substring with at most ${k} zeros: ${length}`);
}

// Invoke main function
main();

// Complexity Analysis: 
// Time Complexity:O(N2), where N is the size of the array. As for every element of the array the inner loop runs for N times.

// Space Complexity: O(1) as no extra space is being used.



//Better


class Solution {
    /* Function to find the length of the
    longest substring with at most k zeros */
    longestOnes(nums, k) {
        
        // Length of the input array
        let n = nums.length;
        
        // Pointers for sliding window approach
        let l = 0, r = 0;
        
        /* Variables to count zeros
        and store maximum length */
        let zeros = 0, maxLen = 0;
               
        /* Iterate through the array 
        using sliding window approach */
        while(r < n){
            if(nums[r] === 0){
                
                /* Increment zeros count 
                when encountering a zero */
                zeros++;  
            }
            while(zeros > k){
                if(nums[l] === 0){
                    
                    /* Decrement zeros count
                    when moving left pointer */
                    zeros--; 
                }
                
                /* Move left pointer to the
                right to shrink the window */
                l++;  
            }
            
            /* Calculate the length 
            of current substring */
            let len = r - l + 1;
            
            /* Update maxLen if the current
            substring length is greater */
            maxLen = Math.max(maxLen, len);
            
            /* Move right pointer 
            to expand the window */
            r++;  
        }
        
        // Return the maximum length
        return maxLen; 
    }
}

let input = [1, 1, 1, 0, 0, 0, 1, 1, 1, 1, 0];
let k = 2;  

// Create an instance of Solution class
let sol = new Solution();

let len = sol.longestOnes(input, k);

// Print the result
console.log(`Length of longest substring with at most ${k} zeros: ${len}`);


// Complexity Analysis: 
// Time Complexity:O(2N), where N is the size of the array. The outer and the inner loop is running for N times each.

// Space Complexity: O(1) as no extra space is being used.



//Optimal
https://static.takeuforward.org/premium/Sliding%20Window%20and%202%20Pointer/Longest%20and%20Smallest%20Window%20Problems/Max%20Consecutive%20Ones%20III/1.png-0pI0Jhgs
https://static.takeuforward.org/premium/Sliding%20Window%20and%202%20Pointer/Longest%20and%20Smallest%20Window%20Problems/Max%20Consecutive%20Ones%20III/2.png-Y9Gdqpmd
https://static.takeuforward.org/premium/Sliding%20Window%20and%202%20Pointer/Longest%20and%20Smallest%20Window%20Problems/Max%20Consecutive%20Ones%20III/3.png-UF62R-61
https://static.takeuforward.org/premium/Sliding%20Window%20and%202%20Pointer/Longest%20and%20Smallest%20Window%20Problems/Max%20Consecutive%20Ones%20III/4.png-3ZxkvS2n
https://static.takeuforward.org/premium/Sliding%20Window%20and%202%20Pointer/Longest%20and%20Smallest%20Window%20Problems/Max%20Consecutive%20Ones%20III/5.png-BM2GwFpn
https://static.takeuforward.org/premium/Sliding%20Window%20and%202%20Pointer/Longest%20and%20Smallest%20Window%20Problems/Max%20Consecutive%20Ones%20III/6.png-3_jVirAt
https://static.takeuforward.org/premium/Sliding%20Window%20and%202%20Pointer/Longest%20and%20Smallest%20Window%20Problems/Max%20Consecutive%20Ones%20III/7.png-dMOU5lLv
https://static.takeuforward.org/premium/Sliding%20Window%20and%202%20Pointer/Longest%20and%20Smallest%20Window%20Problems/Max%20Consecutive%20Ones%20III/8.png-Onb_iQ5G
https://static.takeuforward.org/premium/Sliding%20Window%20and%202%20Pointer/Longest%20and%20Smallest%20Window%20Problems/Max%20Consecutive%20Ones%20III/9.png-gUTgeu8i
https://static.takeuforward.org/premium/Sliding%20Window%20and%202%20Pointer/Longest%20and%20Smallest%20Window%20Problems/Max%20Consecutive%20Ones%20III/10.png-tyyDD3vK








class Solution {
    /*Function to find the length of the
    longest substring with at most k zeros*/
    longestOnes(nums, k) {
        // Length of the input array
        let n = nums.length;
        
        // Pointers for sliding window approach
        let l = 0, r = 0;
        
        /* Variables to count zeros
        and store maximum length */
        let zeros = 0, maxLen = 0;
               
        /* Iterate through the array 
        using sliding window approach */
        while (r < n) {
            
            if(nums[r] == 0) zeros++;
            
            if (zeros > k) {
                if (nums[l] == 0) {
                    
                    /* Decrement zeros count
                    when moving left pointer */
                    zeros--; 
                }
                l++;
            }
            if(zeros <= k){
                /* Calculate the length 
                of current substring */
                let len = r - l + 1;
            
                /* Update maxLen if the current
                substring length is greater */
                maxLen = Math.max(maxLen, len);
            }
            r++;  
        }
        
        // Return the maximum length
        return maxLen; 
    }
}

let input = [1, 1, 1, 0, 0, 0, 1, 1, 1, 1, 0];
let k = 2;

// Create an instance of Solution class
let sol = new Solution();

let len = sol.longestOnes(input, k);

// Print the result
console.log(`Length of longest substring with at most ${k} zeros: ${len}`);



// Complexity Analysis: 
// Time Complexity:O(N), where N is the size of the array. As for every element , the loop run N times.

// Space Complexity: O(1) as no extra space is being used.