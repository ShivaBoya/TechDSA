// Zig Zag or Spiral Traversal
// 100
// Medium
// Companies
// Hint
// IFQ
// Given the root of a binary tree, return the zigzag level order traversal of its nodes' values. (i.e., from left to right, then right to left for the next level and alternate between).


// Examples:
// Input : root = [1, 2, 3, null, 4, 8, 5]

// Output : [ [1] , [3, 2], [4, 8, 5] ]

// Explanation : So at root we move from left to right.

// At next level we move in opposite direction i.e. from right to left.

// At next level again reverse the traversal i.e. from left to right.





// Input : root = [3, 9, 20, null, null, 15, 7]

// Output : [ [3] , [20, 9], [15, 7] ]

// Explanation : So at root we move from left to right.

// At next level we move in opposite direction i.e. from right to left , from 20 to 9.

// At next level again reverse the traversal i.e. from left to right, from 15 to 7.





// Input : root = [5, 1, 2, 8, null, 4, 5, null, 6]

// Output:
// [ [5], [2, 1], [8, 4, 5], [6] ]
// [ [5], [1, 2], [8, 4, 5], [6] ]
// [ [5], [1, 2], [5, 4, 8], [6] ]
// [ [5], [2, 1], [5, 4, 8], [6] ]

// Submit
// Constraints:
// 1 <= Number of Nodes <= 104
// -103 <= Node.val <= 103

// Similar Problems

// Hint 1
// The Breadth-First Search (BFS) approach using a queue is optimal for level-order traversal.

// Hint 2
// An alternative DFS (preorder traversal) approach is possible but requires: Passing the current level index to determine the order dynamically. Storing values in a list of lists where odd levels are reversed before returning.


/**
 * Definition for a binary tree node.
 * class TreeNode {
 *      constructor(val = 0, left = null, right = null){
 *          this.data = val;
 *          this.left = left;
 *          this.right = right;
 *      }
 * }
 **/

https://static.takeuforward.org/premium/Binary%20Trees/FAQs/Zig%20Zag%20or%20Spiral%20Traversal/ZigZag%20or%20Spiral%20Traversal%20-%201.png-8tImQKX5
https://static.takeuforward.org/premium/Binary%20Trees/FAQs/Zig%20Zag%20or%20Spiral%20Traversal/ZigZag%20or%20Spiral%20Traversal%20-%202.png-9UwHBIgq
https://static.takeuforward.org/premium/Binary%20Trees/FAQs/Zig%20Zag%20or%20Spiral%20Traversal/ZigZag%20or%20Spiral%20Traversal%20-%203.png-Ka3UtGdr
https://static.takeuforward.org/premium/Binary%20Trees/FAQs/Zig%20Zag%20or%20Spiral%20Traversal/ZigZag%20or%20Spiral%20Traversal%20-%204.png-05pxheGk



class Solution {
    zigzagLevelOrder(root) {
        // Array to store the result of zigzag traversal
        let result = [];

        // Check if the root is NULL, return an empty result
        if (!root) {
            return result;
        }

        // Queue to perform level order traversal
        let nodesQueue = [];
        nodesQueue.push(root);

        // Flag to determine the direction of traversal (left to right or right to left)
        let leftToRight = true;

        // Continue traversal until the queue is empty
        while (nodesQueue.length) {
            // Get the number of nodes at the current level
            let size = nodesQueue.length;

            // Array to store the values of nodes at the current level
            let row = new Array(size);

            // Traverse nodes at the current level
            for (let i = 0; i < size; i++) {
                // Get the front node from the queue
                let node = nodesQueue.shift();

                // Determine the index to insert the node's value based on the traversal direction
                let index = leftToRight ? i : (size - 1 - i);

                // Insert the node's value at the determined index
                row[index] = node.data;

                // Enqueue the left and right children if they exist
                if (node.left) {
                    nodesQueue.push(node.left);
                }
                if (node.right) {
                    nodesQueue.push(node.right);
                }
            }

            // Switch the traversal direction for the next level
            leftToRight = !leftToRight;

            // Add the current level's values to the result array
            result.push(row);
        }

        // Return the final result of zigzag level order traversal
        return result;
    }
}

// Helper function to print the result
function printResult(result) {
    result.forEach(row => {
        console.log(row.join(' '));
    });
}

// Creating a sample binary tree
let root = new TreeNode(1);
root.left = new TreeNode(2);
root.right = new TreeNode(3);
root.left.left = new TreeNode(4);
root.left.right = new TreeNode(5);
root.right.left = new TreeNode(6);
root.right.right = new TreeNode(7);

let solution = new Solution();

// Get the zigzag level order traversal
let result = solution.zigzagLevelOrder(root);

// Print the result
printResult(result);




// Complexity Analysis
// Time Complexity: O(N) where N is the number of nodes in the binary tree. Each node of the binary tree is enqueued and dequeued exactly once, hence all nodes need to be processed and visited.

// Space Complexity: O(N) where N is the number of nodes in the binary tree. In the worst case, the queue has to hold all the nodes of the last level of the binary tree, the last level could at most hold N/2 nodes hence the space complexity of the queue is proportional to O(N).