// Maximum Width of BT
// 100
// Medium
// Companies
// Hint
// IFQ
// Given the root of a binary tree, return the maximum width of the given tree.



// The maximum width of a tree is the maximum width among all levels. The width of a level is determined by measuring the distance between its end nodes, which are the leftmost and rightmost non-null nodes. The length calculation additionally takes into account the null nodes that would be present between the end nodes if a full binary tree were to stretch down to that level.


// Examples:
// Input : root = [1, 3, 2, 5, 3, null, 9]

// Output : 4

// Explanation :

// So if the below tree would be a full binary tree then there would be total 4 nodes in the last level.

// So the maximum width of the binary tree is between the nodes with value 5 and 9 is equal to 4.
https://static.takeuforward.org/content/ProblemSetter-mTKWEKn1


// Input : root = [1, 3, 2, 5, null, null, 9, 6, null, 7]

// Output : 7

// Explanation :

// If the below tree would be a full binary tree then at last levels there would b 7 nodes including the node with value 6 and 7.

// So the maximum width of binary tree is 7.
https://static.takeuforward.org/content/ProblemSetter-Qds-KkJF


// Input : root = [5, 1, 2, 8, null, 4, 5, null, 6]

// Output:
// 7
// 6
// 3
// 4

// Submit
// Constraints:
// 1 <= Number of Nodes <= 3000
// -1000 <= Node.val <= 1000

// Hint 1
// Initialize a queue with (root, index = 0), where index represents the position in a complete binary tree. Perform BFS level by level

// Hint 2
// Track the first and last index of nodes at the current level. Compute width as last_index - first_index + 1 and update max_width. Add children to the queue with calculated indices based on complete tree properties



https://static.takeuforward.org/premium/Binary%20Trees/FAQs/Maximum%20Width%20of%20BT/Maximum%20Width%20-%201.png-AZVppZC8
https://static.takeuforward.org/premium/Binary%20Trees/FAQs/Maximum%20Width%20of%20BT/Maximum%20Width%20-%202.png-eXfqRnAV
https://static.takeuforward.org/premium/Binary%20Trees/FAQs/Maximum%20Width%20of%20BT/Maximum%20Width%20-%203.png-aU2ITgHF
https://static.takeuforward.org/premium/Binary%20Trees/FAQs/Maximum%20Width%20of%20BT/Maximum%20Width%20-%204.png-cITS-gM1
https://static.takeuforward.org/premium/Binary%20Trees/FAQs/Maximum%20Width%20of%20BT/Maximum%20Width%20-%205.png-RxV1ePRu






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

class Solution {
    // Function widthOfBinaryTree to find the 
    // maximum width of the Binary Tree
    widthOfBinaryTree(root) {
        // If the root is null,
        // the width is zero
        if (!root) {
            return 0;
        }

        // Initialize a variable 'ans'
        // to store the maximum width
        let ans = 0;

        // Create a queue to perform level-order
        // traversal, where each element is a pair
        // of TreeNode* and its position in the level
        let q = [[root, 0]];

        // Perform level-order traversal
        while (q.length > 0) {
            // Get the number of
            // nodes at the current level
            let size = q.length;
            // Get the position of the front
            // node in the current level
            let mmin = q[0][1];
            
            // Store the first and last positions 
            // of nodes in the current level
            let first, last;

            // Process each node
            // in the current level
            for (let i = 0; i < size; i++) {
                // Calculate current position relative
                // to the minimum position in the level
                let cur_id = q[0][1] - mmin;
                // Get the current node
                let node = q[0][0];
                // Pop the front node from the queue
                q.shift();

                // If this is the first node in the level, 
                // update the 'first' variable
                if (i == 0) {
                    first = cur_id;
                }

                // If this is the last node in the level,
                // update the 'last' variable
                if (i == size - 1) {
                    last = cur_id;
                }

                // Enqueue the left child of the 
                // current node with its position
                if (node.left) {
                    q.push([node.left, cur_id * 2 + 1]);
                }

                // Enqueue the right child of the
                // current node with its position
                if (node.right) {
                    q.push([node.right, cur_id * 2 + 2]);
                }
            }

            // Update the maximum width by calculating
            // the difference between the first and last
            // positions, and adding 1
            ans = Math.max(ans, last - first + 1);
        }

        // Return the maximum
        // width of the binary tree
        return ans;
    }
}

// Example usage
let root = new TreeNode(3);
root.left = new TreeNode(5);
root.right = new TreeNode(1);
root.left.left = new TreeNode(6);
root.left.right = new TreeNode(2);
root.right.left = new TreeNode(0);
root.right.right = new TreeNode(8);
root.left.right.left = new TreeNode(7);
root.left.right.right = new TreeNode(4);

let sol = new Solution();
let maxWidth = sol.widthOfBinaryTree(root);

console.log("Maximum width of the binary tree is: " + maxWidth);





// Complexity Analysis
// Time Complexity: O(N) where N is the number of nodes in the binary tree. Each node of the binary tree is enqueued and dequeued exactly once, hence all nodes need to be processed and visited. Processing each node takes constant time operations which contributes to the overall linear time complexity.

// Space Complexity: O(N) where N is the number of nodes in the binary tree. In the worst case, the queue has to hold all the nodes of the last level of the binary tree, the last level could at most hold N/2 nodes hence the space complexity of the queue is proportional to O(N).