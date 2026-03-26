// Minimum multiplications to reach end
// 100
// Hard
// Companies
// Hint
// IFQ
// Given start, end, and an array arr of n numbers. At each step, the start is multiplied by any number in the array and then a mod operation with 100000 is done to get the new start.



// Find the minimum steps in which the end can be achieved starting from the start. If it is not possible to reach the end, then return -1.


// Examples:
// Input: arr = [2, 5, 7], start = 3, end = 30

// Output: 2

// Explanation: 

// Step 1: 3*2 = 6 % 100000 = 6 

// Step 2: 6*5 = 30 % 100000 = 30

// Therefore, in minimum 2 multiplications, we reach the end number which is treated as a destination node of a graph here.

// Input: arr = [3, 4, 65], start = 7, end = 66175

// Output: 4

// Explanation: 

// Step 1: 7*3 = 21 % 100000 = 21 

// Step 2: 21*3 = 6 % 100000 = 63 

// Step 3: 63*65 = 4095 % 100000 = 4095 

// Step 4: 4095*65 = 266175 % 100000 = 66175

// Therefore, in minimum 4 multiplications we reach the end number which is treated as a destination node of a graph here.

// Input: arr = [3, 4, 65], start = 7, end = 21

// Output:
// 0
// 1
// 3
// 2

// Submit
// Constraints:
//   1 <= n <= 104
//   1 <= arr[i] <= 104
//   1 <= start, end < 105

// Hint 1
// Use a queue where each entry contains (current_value, steps_taken). Maintain a visited set (or boolean array of size 100000) to avoid cycles.

// Hint 2
// Process each number, generate new numbers (current * num) % 100000 for each num in arr, and enqueue them if they haven't been visited. If end is reached, return the number of steps. If


https://static.takeuforward.org/premium/Graphs/Shortest%20Path%20Algorithms/Minimum%20multiplications%20to%20reach%20end/-aPs8d4HD




class Solution {
    
    /* Function to determine minimum 
    multiplications to reach end */
    minimumMultiplications(arr, start, end) {
        
        // Base case
        if (start === end) return 0;
        
        // Size of array
        let n = arr.length;
        let mod = 100000; // mod
        
        /* Array to store minimum 
        steps (distance array) */
        let minSteps = new Array(100000).fill(Number.MAX_SAFE_INTEGER);
        
        /* Queue to implement 
        Dijkstra's algorithm */
        let q = [];
        
        // Mark initial position as 0
        minSteps[start] = 0;
        
        // Add the initial node to queue
        q.push([0, start]);
        
        // Until the queue is empty
        while (q.length > 0) {
            
            // Get the element
            let [steps, val] = q.shift();
            
            // Check for adjacent neighbors
            for (let i = 0; i < n; i++) {
                
                // Value of neighboring node
                let num = (val * arr[i]) % mod;
                
                // If end is reached, return steps taken
                if (num === end) return steps + 1;
                
                /* Check if the current steps taken is 
                less than earlier known steps */
                if (steps + 1 < minSteps[num]) {
                    
                    // Update the known steps
                    minSteps[num] = steps + 1;
                    
                    // Insert the pair in queue
                    q.push([steps + 1, num]);
                }
            }
        }
        
        /* Return -1 if reaching 
        end is not possible */
        return -1;
    }
}

let start = 3, end = 30;
let arr = [2, 5, 7];

/* Creating an instance of 
Solution class */
let sol = new Solution();

/* Function call to determine minimum 
multiplications to reach end */
let ans = sol.minimumMultiplications(arr, start, end);

// Output
console.log("The minimum multiplications to reach end is:", ans);



// Complexity Analysis:
// Time Complexity: O(100000*N) (where N is the length of given array)
// A simple BFS traversal is performed taking O(V+E) time, where V represents nodes (which can be 100000 in the worst case) and E represents the number of edges (transitions) (which can be 100000*N, since for every value, N edges are formed). This makes the overall time complexity as O(100000*N).

// Space Complexity: O(100000*N)

// Queue space will store all the transitions possible in worst-case resulting in O(100000*N) space.
// The array to store minimum steps takes O(100000) space.