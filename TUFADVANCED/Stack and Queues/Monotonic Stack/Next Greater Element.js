// Next Greater Element
// 100
// Medium
// Companies
// Hint
// IFQ
// Given an array arr of size n containing elements, find the next greater element for each element in the array in the order of their appearance.



// The next greater element of an element in the array is the nearest element on the right that is greater than the current element.



// If there does not exist a next greater element for the current element, then the next greater element for that element is -1.


// Examples:
// Input: arr = [1, 3, 2, 4]

// Output: [3, 4, 4, -1]

// Explanation: In the array, the next larger element to 1 is 3, 3 is 4, 2 is 4 and for 4 is -1, since it does not exist.

// Input: arr = [6, 8, 0, 1, 3]

// Output: [8, -1, 1, 3, -1]

// Explanation: In the array, the next larger element to 6 is 8, for 8 there is no larger elements hence it is -1, for 0 it is 1 , for 1 it is 3 and then for 3 there is no larger element on the right and hence -1.

// Input: arr = [1, 3, 2]

// Output:
// [3, -1, 3]
// [3, 2, -1]
// [3, -1, -1]
// [3, 3, -1]

// Submit
// Constraints:
//   1 ≤ n ≤ 105
//   0 ≤ arr[i] ≤ 109

// Similar Problems

// Hint 1
// A decreasing stack (monotonic decreasing order) helps efficiently track elements whose next greater element is yet to be found. Traverse the array from right to left

// Hint 2
// Maintain a stack of elements, ensuring the top element is always greater than the current element.






//Brute

https://static.takeuforward.org/premium/Stack%20and%20Queues/Monotonic%20Stack/Next%20Greater%20Element/1.png-4dZv1Eb6
https://static.takeuforward.org/premium/Stack%20and%20Queues/Monotonic%20Stack/Next%20Greater%20Element/2.png-A6qgo6Yl
https://static.takeuforward.org/premium/Stack%20and%20Queues/Monotonic%20Stack/Next%20Greater%20Element/3.png-QmnyQcUD
https://static.takeuforward.org/premium/Stack%20and%20Queues/Monotonic%20Stack/Next%20Greater%20Element/4.png-lc66WqdU
https://static.takeuforward.org/premium/Stack%20and%20Queues/Monotonic%20Stack/Next%20Greater%20Element/5.png-M-Pqs9lt


class Solution {

    /* Function to find the next greater 
    element for each element in the array */
    nextLargerElement(arr) {
        
        let n = arr.length; // size of array
        
        // To store the next greater elements
        let ans = new Array(n).fill(-1);
        
        for(let i = 0; i < n; i++) {
            
            // Get the current element
            let currEle = arr[i];
            
            /* Nested loop to get the 
            next greater element */
            for(let j = i + 1; j < n; j++) {
                
                // If the next greater element is found
                if(arr[j] > currEle) {
                    
                    // Store the next greater element
                    ans[i] = arr[j];
                    
                    // Break from the loop
                    break;
                }    
            }
        }
        
        // Return the answer
        return ans;
    }
}

// Creating an instance of Solution class
let sol = new Solution();

let n = 4;
let arr = [1, 3, 2, 4];

/* Function call to find the next greater element
for each element in the array */
let ans = sol.nextLargerElement(arr);

console.log("The next greater elements are: " + ans.join(" "));


// Complexity Analysis:
// Time Complexity: O(N2) (where N is the size of given array)
// Using two nested for loops to find the next greater elements.

// Space Complexity: O(N) The space required to store the answer is O(N).




//Optimall

https://static.takeuforward.org/premium/Stack%20and%20Queues/Monotonic%20Stack/Next%20Greater%20Element/1.png-vXOEWzFv
https://static.takeuforward.org/premium/Stack%20and%20Queues/Monotonic%20Stack/Next%20Greater%20Element/2.png-4K2C0VTV
https://static.takeuforward.org/premium/Stack%20and%20Queues/Monotonic%20Stack/Next%20Greater%20Element/3.png-hF0ZnVq4
https://static.takeuforward.org/premium/Stack%20and%20Queues/Monotonic%20Stack/Next%20Greater%20Element/4.png-XAviWH4u
https://static.takeuforward.org/premium/Stack%20and%20Queues/Monotonic%20Stack/Next%20Greater%20Element/5.png-XxLF-TCx
https://static.takeuforward.org/premium/Stack%20and%20Queues/Monotonic%20Stack/Next%20Greater%20Element/6.png-_9TNMuvc



class Solution {

    /* Function to find the next greater 
    element for each element in the array */
    nextLargerElement(arr) {
        
        let n = arr.length; // size of array
        
        // To store the next greater elements
        let ans = new Array(n).fill(-1);
        
        // Stack to get elements in LIFO fashion
        let st = [];
        
        // Start traversing from the back
        for(let i = n - 1; i >= 0; i--) {
            
            // Get the current element
            let currEle = arr[i];
            
            /* Pop the elements in the stack until 
            the stack is not empty and the top 
            element is not the greater element */
            while(st.length > 0 && 
                  st[st.length - 1] <= currEle) {
                st.pop();
            }
            
            /* If the greater element is not 
            found, stack will be empty */
            if(st.length === 0) 
                ans[i] = -1;
            else 
                // Else store the answer
                ans[i] = st[st.length - 1];
            
            /* Push the current element in the stack 
            maintaining the decreasing order */
            st.push(currEle);
        }
        
        // Return the result
        return ans;
    }
}

// Creating an instance of Solution class
let sol = new Solution();

let n = 4;
let arr = [1, 3, 2, 4];

/* Function call to find the next greater 
element for each element in the array */
let ans = sol.nextLargerElement(arr);

console.log("The next greater elements are: " + ans.join(" "));




// Complexity Analysis:
// Time Complexity: O(N) (where N is the size of the array)
// Traversing on the hypothetical array takes O(2N) time and traversing the stack will take overall O(2N) time as all the elements are pushed in the stack once.

// Space Complexity: O(N)
// The answer array takes O(N) space and the space used by stack will be O(N) in the worst case.