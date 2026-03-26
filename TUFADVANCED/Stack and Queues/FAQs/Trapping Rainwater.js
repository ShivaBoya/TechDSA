// Trapping Rainwater
// 100
// Hard
// Companies
// Hint
// IFQ
// Given an array of non-negative integers, height representing the elevation of ground. Calculate the amount of water that can be trapped after rain.


// Examples:
// Input: height= [0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 2, 1]

// Output: 6

// Explanation: As seen from the diagram 1+1+2+1+1=6 unit of water can be trapped





// Input: height= [4, 2, 0, 3, 2, 5]

// Output: 9

// Expalanation: 2+4+1+2=9 unit of water can be trapped

// Input: height= [7, 4, 0, 9]

// Output:
// 9
// 13
// 10
// 12

// Submit
// Constraints:
//   n == height.length
//   1 <= n <= 105
//   0 <= height[i] <= 105

// Similar Problems

// Hint 1
// Compute left_max[i] → Maximum height from the left up to index i. Compute right_max[i] → Maximum height from the right up to index i. Water trapped at index i is: max(0, min({left_max}[i], {right_max}[i]) - {height}[i])

// Hint 2
// Use two pointers (left and right), tracking left_max and right_max. Always process the shorter side first, as it is the limiting factor for trapping water.






//Brute

https://static.takeuforward.org/premium/Stack%20and%20Queues/FAQs/Trapping%20Rainwater/1.png--4alm8O-
https://static.takeuforward.org/premium/Stack%20and%20Queues/FAQs/Trapping%20Rainwater/2.png-cT6w-NU_
https://static.takeuforward.org/premium/Stack%20and%20Queues/FAQs/Trapping%20Rainwater/3.png-hktgSIbi
https://static.takeuforward.org/premium/Stack%20and%20Queues/FAQs/Trapping%20Rainwater/4.png-fjvSfC9W
https://static.takeuforward.org/premium/Stack%20and%20Queues/FAQs/Trapping%20Rainwater/5.png-iQc3JjyC
https://static.takeuforward.org/premium/Stack%20and%20Queues/FAQs/Trapping%20Rainwater/6.png-McSs6aA2
https://static.takeuforward.org/premium/Stack%20and%20Queues/FAQs/Trapping%20Rainwater/7.png-LLw61dIb
https://static.takeuforward.org/premium/Stack%20and%20Queues/FAQs/Trapping%20Rainwater/8.png-0SD7gtaa







class Solution {
    // Function to find the prefix maximum array
    findPrefixMax(arr, n) {
        // To store the prefix maximum
        const prefixMax = new Array(n);
        
        // Initial configuration
        prefixMax[0] = arr[0];
        
        // Traverse the array
        for (let i = 1; i < n; i++) {
            
            // Store the maximum till ith index
            prefixMax[i] = 
                Math.max(prefixMax[i-1], arr[i]);
        }
        
        // Return the prefix maximum array
        return prefixMax;
    }
    
    // Function to find the suffix maximum array
    findSuffixMax(arr, n) {
        // To store the suffix maximum
        const suffixMax = new Array(n);
        
        // Initial configuration
        suffixMax[n-1] = arr[n-1];
        
        // Traverse the array
        for (let i = n-2; i >= 0; i--) {
            
            // Store the maximum till ith index
            suffixMax[i] = 
                Math.max(suffixMax[i+1], arr[i]);
        }
        
        // Return the suffix maximum array
        return suffixMax;
    }
    
    // Function to get the trapped water
    trap(height) {
        const n = height.length; // Size of array
    
        // To store the total trapped rainwater
        let total = 0;
        
        // Calculate prefix maximum array
        const leftMax = this.findPrefixMax(height, n);
        
        // Calculate suffix maximum array
        const rightMax = this.findSuffixMax(height, n);
        
        // Traverse the array
        for (let i = 0; i < n; i++) {
            
            /* If there are higher grounds 
            on both side to hold water */
            if (height[i] < leftMax[i] &&
                height[i] < rightMax[i]) {
                
                // Add up the water on top of current height
                total += ( Math.min(leftMax[i], rightMax[i]) - 
                           height[i] );
            }
        }
        
        // Return the result
        return total;
    }
}

// Array representing height
const heights = [4, 2, 0, 3, 2, 5];

// Creating an instance of Solution class
const sol = new Solution();

// Function call to get the trapped water
const ans = sol.trap(heights);

console.log("The trapped rainwater is:", ans);



// Complexity Analysis:
// Time Complexity: O(N) (where N is the size of given array)

// Calculating the Prefix and Suffix Maximum Arrays take O(N) time each.
// Traversing on the given array once takes O(N) time.
// Space Complexity: O(N)
// Storing the Prefix and Suffix Maximum Arrays takes O(N) space each.



//optimall

https://static.takeuforward.org/premium/Stack%20and%20Queues/FAQs/Trapping%20Rainwater/1.png-6h6a_iXN
https://static.takeuforward.org/premium/Stack%20and%20Queues/FAQs/Trapping%20Rainwater/2.png-YWG9pcQS
https://static.takeuforward.org/premium/Stack%20and%20Queues/FAQs/Trapping%20Rainwater/3.png-QS_uqG3J
https://static.takeuforward.org/premium/Stack%20and%20Queues/FAQs/Trapping%20Rainwater/4.png-Na5vPmFe
https://static.takeuforward.org/premium/Stack%20and%20Queues/FAQs/Trapping%20Rainwater/5.png-RpuY6TFi
https://static.takeuforward.org/premium/Stack%20/%20Queues/FAQs/Trapping%20Rainwater/6.png-q1im7i8n
https://static.takeuforward.org/premium/Stack%20and%20Queues/FAQs/Trapping%20Rainwater/7.png-v4K9HWdC
https://static.takeuforward.org/premium/Stack%20and%20Queues/FAQs/Trapping%20Rainwater/8.png-qV4OOOV2






class Solution {
    
    // Function to get the trapped water
    trap(height) {
        
        let n = height.length; // Size of array
    
        // To store the total trapped rainwater
        let total = 0;
        
        // To store the maximums on both sides
        let leftMax = 0, rightMax = 0;
        
        // Left and Right pointers
        let left = 0, right = n - 1;
        
        // Traverse from both ends
        while (left < right) {
            
            // If left height is smaller or equal
            if (height[left] <= height[right]) {
                
                // If water can be stored
                if (leftMax > height[left]) {
                    
                    // Update total water
                    total += leftMax - height[left];
                }
                
                // Else update maximum height on left
                else leftMax = height[left];
                
                // Shift left by 1
                left = left + 1;
            }
            
            // Else if right height is smaller
            else {
                
                // If water can be stored
                if (rightMax > height[right]) {
                    
                    // Update total water
                    total += rightMax - height[right];
                }
                
                // Else update maximum height on right
                else rightMax = height[right];
                
                // Shift right by 1
                right = right - 1;
            }
        }
        
        // Return the result
        return total;
    }
}

// Creating an instance of Solution class
const sol = new Solution();

// Function call to get the trapped water
const heights = [4, 2, 0, 3, 2, 5];
const ans = sol.trap(heights);

console.log("The trapped rainwater is:", ans);





// Complexity Analysis:
// Time Complexity: O(N) (where N is the size of given array)
// The left and right pointers will traverse the whole array in total taking O(N) time.

// Space Complexity: O(1)
// Using only a couple of variables.
