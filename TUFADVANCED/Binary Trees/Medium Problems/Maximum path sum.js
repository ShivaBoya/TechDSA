// Maximum path sum
// 100
// Medium
// Companies
// Hint
// IFQ
// In a binary tree, a path is a list of nodes where there is an edge between every pair of neighbouring nodes. A node may only make a single appearance in the sequence. The total of each node's values along a path is its path sum. Return the largest path sum of all non-empty paths given the root of a binary tree.



// Note: The path does not have to go via the root.


// Examples:
// Input : root = [20, 9, -10, null, null, 15, 7]

// Output : 34

// Explanation : The path from node 15 to node 9 has maximum path sum.

// The path is 15 -> -10 -> 20 -> 9.
https://static.takeuforward.org/content/ProblemSetter-gLEBhSXO


// Input : root = [-10, 9, 20, null, null, 15, 7]

// Output : 42

// Explanation : The path from node 15 to node 7 has maximum path sum.

// The path is 15 -> 20 -> 7.

https://static.takeuforward.org/content/ProblemSetter-BBBySXwH

// Input : root = [1, 2, 3, null, 4]



// Output:
// 6
// 4
// 7
// 10

// Submit
// Constraints:
// 1 <= Number of Nodes <= 3*104
// -103 <= Node.val <= 103

// Similar Problems

// Hint 1
// Compute the maximum path sum ending at the current node as the max of:max(left subtree sum,right subtree sum)+current node value. (This ensures we include only one child when extending the path upwards).

// Hint 2
// Compute the maximum sum passing through the node by considering both children and the node’s value:left sum+right sum+node value. Maintain a global maximum that tracks the highest encountered path sum.



https://static.takeuforward.org/premium/Binary%20Trees/Medium%20Problems/Maximum%20path%20sum/-rWy1W2ex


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
    /* Recursive function to find the maximum path sum
    for a given subtree rooted at 'root'
    The variable 'maxi' is updated to store the maximum path sum encountered  */
    findMaxPathSum(root, maxi) {
        // Base case: If the current node is null, return 0
        if (root === null) {
            return 0;
        }

        // Calculate the maximum path sum
        // for the left and right subtrees
        const leftMaxPath = Math.max(0, this.findMaxPathSum(root.left, maxi));
        const rightMaxPath = Math.max(0, this.findMaxPathSum(root.right, maxi));

        // Update the overall maximum
        // path sum including the current node
        maxi[0] = Math.max(maxi[0], leftMaxPath + rightMaxPath + root.data);

        /* Return the maximum sum considering
        only one branch (either left or right)
        along with the current node */
        return Math.max(leftMaxPath, rightMaxPath) + root.data;
    }

    // Function to find the maximum
    // path sum for the entire binary tree
    maxPathSum(root) {
        // Initialize maxi to the
        // minimum possible integer value
        const maxi = [-Infinity];

        // Call the recursive function to
        // find the maximum path sum
        this.findMaxPathSum(root, maxi);

        // Return the final maximum path sum
        return maxi[0];
    }
}

// Creating a sample binary tree
const root = new TreeNode(1);
root.left = new TreeNode(2);
root.right = new TreeNode(3);
root.left.left = new TreeNode(4);
root.left.right = new TreeNode(5);
root.left.right.right = new TreeNode(6);
root.left.right.right.right = new TreeNode(7);

// Creating an instance of the Solution class
const solution = new Solution();

// Finding and printing the maximum path sum
const maxPathSum = solution.maxPathSum(root);
console.log("Maximum Path Sum:", maxPathSum);



// Complexity Analysis
// Time Complexity: O(N) where N is the number of nodes in the Binary Tree. This complexity arises from visiting each node exactly once during the recursive traversal.

// Space Complexity: O(1) as no additional space or data structures are created that are proportional to the input size of the tree. O(H) Recursive Stack Auxiliary Space