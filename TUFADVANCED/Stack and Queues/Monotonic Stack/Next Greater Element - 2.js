// Next Greater Element - 2
// 100
// Medium
// Companies
// Hint
// IFQ
// Given a circular integer array arr, return the next greater element for every element in arr.



// The next greater element for an element x is the first element greater than x that we come across while traversing the array in a clockwise manner.



// If it doesn't exist, return -1 for that element element.


// Examples:
// Input: arr = [3, 10, 4, 2, 1, 2, 6, 1, 7, 2, 9]

// Output: [10, -1, 6, 6, 2, 6, 7, 7, 9, 9, 10]

// Explanation: For the first element in arr i.e, 3, the greater element which comes next to it while traversing and is closest to it is 10. Hence,10 is present on index 0 in the resultant array. Now for the second element i.e, 10, there is no greater number and hence -1 is it’s next greater element (NGE). Similarly, we got the NGEs for all other elements present in arr.  

// Input: arr = [5, 7, 1, 7, 6, 0]

// Output: [7, -1, 7, -1, 7, 5]

// Explanation: For the first element in arr i.e, 5, the greater element which comes next to it while traversing and is closest to it is 7. Now for the second element i.e, 7, there is no greater number and hence -1 is it’s next greater element (NGE). Similarly, we got the NGEs for all other elements present in arr.

// Input: arr = [1, 2, 3, 4, 5]

// Output:
// [2, 3, 4, 5, 5]
// [5, 5, 5, 5, -1]
// [2, 3, 4, 5, 2]
// [2, 3, 4, 5, -1]

// Submit
// Constraints:
//   1 ≤ n≤ 105
//   0 ≤ arr[i] ≤ 109

// Similar Problems

// Hint 1
// Since the array is circular, we simulate two passes over the array by iterating twice (2n iterations). For every element.

// Hint 2
// For every element in the first pass, push it onto the stack, and during the second pass, process elements as if the array is extended. If an element finds a greater element in the first or second pass, update its NGE; otherwise, assign -1.








//Brute

https://static.takeuforward.org/premium/Stack%20and%20Queues/Monotonic%20Stack/Next%20Greater%20Element%20-%202/1.png-DUBq-L1R
https://static.takeuforward.org/premium/Stack%20and%20Queues/Monotonic%20Stack/Next%20Greater%20Element%20-%202/2.png-kV66NFJq
https://static.takeuforward.org/premium/Stack%20and%20Queues/Monotonic%20Stack/Next%20Greater%20Element%20-%202/3.png-GJ_hEskx
https://static.takeuforward.org/premium/Stack%20and%20Queues/Monotonic%20Stack/Next%20Greater%20Element%20-%202/4.png-bJF2YFb0
https://static.takeuforward.org/premium/Stack%20and%20Queues/Monotonic%20Stack/Next%20Greater%20Element%20-%202/5.png-RwNDnc2N
https://static.takeuforward.org/premium/Stack%20and%20Queues/Monotonic%20Stack/Next%20Greater%20Element%20-%202/6.png-0T2GptSU
https://static.takeuforward.org/premium/Stack%20and%20Queues/Monotonic%20Stack/Next%20Greater%20Element%20-%202/7.png-8abqGI3E
https://static.takeuforward.org/premium/Stack%20and%20Queues/Monotonic%20Stack/Next%20Greater%20Element%20-%202/8.png-9POK6mNb



class Solution {

    /* Function to find the next greater element
    for each element in the circular array */
    nextGreaterElements(arr) {
        
        let n = arr.length; // size of array
       
        // To store the next greater elements
        let ans = new Array(n).fill(-1);
       
        for(let i = 0; i < n; i++) {
           
            // Get the current element
            let currEle = arr[i];
            
            /* Nested loop to get the 
            next greater element */
            for(let j = 1; j < n; j++) {
               
                // Getting the hypothetical index
                let ind = (j + i) % n;
               
                // If the next greater element is found
                if(arr[ind] > currEle) {
                   
                    // Store the next greater element
                    ans[i] = arr[ind];
                   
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

let n = 6;
let arr = [5, 7, 1, 7, 6, 0];

/* Function call to find the next greater element
for each element in the circular array */
let ans = sol.nextGreaterElements(arr);

console.log("The next greater elements are: " + ans.join(" "));


// Complexity Analysis:
// Time Complexity: O(N2) (where N is the size of given array)
// Using two nested for loops to find the next greater elements.

// Space Complexity: O(N) The space required to store the answer is O(N).




//Optimall

https://static.takeuforward.org/premium/Stack%20and%20Queues/Monotonic%20Stack/Next%20Greater%20Element%20-%202/1.png-oIsSZ8cq
https://static.takeuforward.org/premium/Stack%20and%20Queues/Monotonic%20Stack/Next%20Greater%20Element%20-%202/2.png-JdHje3Y4
https://static.takeuforward.org/premium/Stack%20and%20Queues/Monotonic%20Stack/Next%20Greater%20Element%20-%202/3.png-XnzRGDN0
https://static.takeuforward.org/premium/Stack%20and%20Queues/Monotonic%20Stack/Next%20Greater%20Element%20-%202/4.png-dr3a0DXO
https://static.takeuforward.org/premium/Stack%20and%20Queues/Monotonic%20Stack/Next%20Greater%20Element%20-%202/5.png-U14p2B7W
https://static.takeuforward.org/premium/Stack%20and%20Queues/Monotonic%20Stack/Next%20Greater%20Element%20-%202/6.png-Dx8kYOcM
https://static.takeuforward.org/premium/Stack%20/%20Queues/Monotonic%20Stack/Next%20Greater%20Element%20-%202/Image_7-9MtoI8oq
https://static.takeuforward.org/premium/Stack%20and%20Queues/Monotonic%20Stack/Next%20Greater%20Element%20-%202/8.png-fSw-oHpT
class Solution {
    
    /* Function to find the next greater 
    element for each element in the array */
    nextGreaterElements(arr) {
        
        let n = arr.length; // size of array
        
        // To store the next greater elements
        let ans = new Array(n).fill(-1);
        
        // Stack to get elements in LIFO fashion
        let st = [];
        
        // Start traversing from the back
        for (let i = 2 * n - 1; i >= 0; i--) {
            
            // Get the actual index
            let ind = i % n;
            
            // Get the current element
            let currEle = arr[ind];
            
            /* Pop the elements in the stack until 
            the stack is not empty and the top 
            element is not the greater element */
            while (st.length > 0 && st[st.length - 1] <= currEle) {
                st.pop();
            }
            
            // Store the answer for the second half
            if (i < n) {
                
                /* If the greater element is not 
                found, stack will be empty */
                if (st.length > 0) 
                    ans[i] = st[st.length - 1];
            }
            
            /* Push the current element in the stack 
            maintaining the decreasing order */
            st.push(currEle);
        }
        
        // Return the result
        return ans;
    }
}

// Driver Code
let arr = [5, 7, 1, 7, 6, 0];

// Creating an instance of Solution class
let sol = new Solution();

// Function call to find the next greater 
// element for each element in the array
let ans = sol.nextGreaterElements(arr);

console.log("The next greater elements are:", ans);






// Complexity Analysis:
// Time Complexity: O(N) (where N is the size of the array)
// Traversing on the array takes O(N) time and traversing the stack will take overall O(N) time as all the elements are pushed in the stack once.

// Space Complexity: O(N)
// The answer array takes O(N) space and the space used by stack will be O(N) in the worst case