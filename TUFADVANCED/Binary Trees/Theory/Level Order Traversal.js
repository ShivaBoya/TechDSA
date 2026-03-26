// Level Order Traversal
// 100
// Easy
// Companies
// Hint
// IFQ
// Given the root of a binary tree, return the level order traversal of its nodes' values. (i.e., from left to right, level by level).


// Examples:
// Input : root = [3, 9, 20, null, null, 15, 7]

// Output : [ [3] , [9, 20] , [15, 7] ]

// Explanation :

https://static.takeuforward.org/content/ProblemSetter-rPjEzBZp



// Input : root = [1, 4, null, 4 2]

// Output : [ [1] , [4] , [4, 2] ]

// Explanation :



https://static.takeuforward.org/content/ProblemSetter-6BBpQBUc

// Input : root = [5, 1, 2, 8, null, 4, 5, null, 6]

// Output:
// [ [5], [1, 2], [8, 4], [5, 6] ]
// [ [5], [2, 1], [8, 5, 4], [6] ]
// [ [5], [1, 2, 8], [4, 5], [6] ]
// [ [5], [1, 2], [8, 4, 5], [6] ]

// Submit
// Constraints:
// 0 <= Number of Nodes <= 2000
// -1000 <= Node.val <= 2000

// Similar Problems

// Hint 1
// A queue (FIFO) is the best way to handle level order traversal since we process nodes level by level.

// Hint 2
// Push the root node into the queue. While the queue is not empty, process all nodes at the current level, then enqueue their left and right children for the next level.




//Queue Based Approch

https://static.takeuforward.org/premium/Binary%20Trees/Theory%20and%20Traversals/Level%20Order%20Traversal/Level%20Order%20Traversal%20-%201.png-fEkiMPBv
https://static.takeuforward.org/premium/Binary%20Trees/Theory%20and%20Traversals/Level%20Order%20Traversal/Level%20Order%20Traversal%20-%202.png-6D-OuunH
https://static.takeuforward.org/premium/Binary%20Trees/Theory%20and%20Traversals/Level%20Order%20Traversal/Level%20Order%20Traversal%20-%203.png-NF5c3g0k
https://static.takeuforward.org/premium/Binary%20Trees/Theory%20and%20Traversals/Level%20Order%20Traversal/Level%20Order%20Traversal%20-%204.png-NRSOQIZj
https://static.takeuforward.org/premium/Binary%20Trees/Theory%20and%20Traversals/Level%20Order%20Traversal/Level%20Order%20Traversal%20-%205.png-aeZD7w-s



/**
 * Definition for a binary tree node.
 * class TreeNode {
 *      constructor(val = 0, left = null, right = null) {
 *          this.data = val;
 *          this.left = left;
 *          this.right = right;
 *      }
 * }
 **/

class TreeNode {
    constructor(val = 0, left = null, right = null) {
        this.data = val;
        this.left = left;
        this.right = right;
    }
}

class Solution {
    // Function to perform level-order traversal of a binary tree
    levelOrder(root) {
        // Create an array to store levels
        const ans = [];
        if (!root) {
            // If the tree is empty, return an empty array
            return ans;
        }
        
        // Create a queue to store nodes for level-order traversal
        const q = [];
        // Add the root node to the queue
        q.push(root);
        
        while (q.length > 0) {
            // Get the size of the current level
            const size = q.length;
            // Create an array to store nodes at the current level
            const level = [];
            
            for (let i = 0; i < size; i++) {
                // Get the front node from the queue
                const node = q.shift();
                // Add the node value to the current level array
                level.push(node.data);
                
                // Enqueue the child nodes if they exist
                if (node.left !== null) {
                    q.push(node.left);
                }
                if (node.right !== null) {
                    q.push(node.right);
                }
            }
            // Add the current level to the answer array
            ans.push(level);
        }
        // Return the level-order traversal of the tree
        return ans;
    }
}

// Function to print the elements of an array
function printArray(arr) {
    // Iterate through the array and print each element
    console.log(arr.join(' '));
}

// Main function to test the level-order traversal
(function() {
    // Creating a sample binary tree
    const root = new TreeNode(1);
    root.left = new TreeNode(2);
    root.right = new TreeNode(3);
    root.left.left = new TreeNode(4);
    root.left.right = new TreeNode(5);
    
    // Create an instance of the Solution class
    const solution = new Solution();
    // Perform level-order traversal
    const result = solution.levelOrder(root);
    
    console.log("Level Order Traversal of Tree:");
    // Printing the level order traversal result
    result.forEach(level => printArray(level));
})();



// Complexity Analysis :
// Time Complexity: O(N) where N is the number of nodes in the binary tree. Each node of the binary tree is enqueued and dequeued exactly once, hence all nodes need to be processed and visited. Processing each node takes constant time operations which contributes to the overall linear time complexity.

// Space Complexity: O(N) where N is the number of nodes in the binary tree. In the worst case, the queue has to hold all the nodes of the last level of the binary tree; the last level could at most hold N/2 nodes, hence the space complexity of the queue is proportional to O(N). The resultant vector answer also stores the values of the nodes level by level and hence contains all the nodes of the tree contributing to O(N) space as well.