// Check for balanced binary tree
// 100
// Medium
// Companies
// Hint
// IFQ
// Given a binary tree root, find if it is height-balanced or not.



// A tree is height-balanced if the difference between the heights of left and right subtrees is not more than one for all nodes of the tree. 


// Examples:
// Input : [3, 9, 20, null, null, 15, 7]

// Output : Yes

// Explanation :

https://static.takeuforward.org/content/ProblemSetter-MQ-fF3Hv

// Input : [1, 2, null, null, 3]

// Output : No

// Explanation :
https://static.takeuforward.org/content/ProblemSetter-BEw-GjtR


// Input : root = [5, 1, 2, 8, 3, null, 5, null, 4]

// Output:
// No
// Yes

// Submit
// Constraints:
// 1 <= Number of Nodes <= 105
// 1 <= Node.val <= 105

// Similar Problems

// Hint 1
// We return the height of a subtree only if it is balanced. If at any point the height difference exceeds 1, we return an invalid flag (e.g., -1), allowing us to terminate early.

// Hint 2
// An iterative solution using level-order traversal (BFS) is possible, but it requires extra storage for tracking subtree heights, making it less efficient than the recursive approach.



//Brute
https://static.takeuforward.org/premium/Binary%20Trees/Medium%20Problems/Check%20for%20balanced%20binary%20tree/-ZlpOKQDY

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
    isBalanced(root) {
        // If the tree is empty, it's balanced
        if (root === null) {
            return true;
        }

        // Calculate the height of left and right subtrees
        let leftHeight = this.getHeight(root.left);
        let rightHeight = this.getHeight(root.right);

        // Check if the absolute difference in heights
        // of left and right subtrees is <= 1
        if (Math.abs(leftHeight - rightHeight) <= 1 &&
            this.isBalanced(root.left) &&
            this.isBalanced(root.right)) {
            return true;
        }

        // If any condition fails, the tree is unbalanced
        return false;
    }

    // Function to calculate the height of a subtree
    getHeight(root) {
        // Base case: if the current node is NULL,
        // return 0 (height of an empty tree)
        if (root === null) {
            return 0;
        }

        // Recursively calculate the height
        // of left and right subtrees
        let leftHeight = this.getHeight(root.left);
        let rightHeight = this.getHeight(root.right);

        // Return the maximum height of left and right subtrees
        // plus 1 (to account for the current node)
        return Math.max(leftHeight, rightHeight) + 1;
    }
}

// Main function
(function main() {
    // Creating a sample binary tree
    let root = new TreeNode(1);
    root.left = new TreeNode(2);
    root.right = new TreeNode(3);
    root.left.left = new TreeNode(4);
    root.left.right = new TreeNode(5);
    root.left.right.right = new TreeNode(6);
    root.left.right.right.right = new TreeNode(7);

    // Creating an instance of the Solution class
    let solution = new Solution();

    // Checking if the tree is balanced
    if (solution.isBalanced(root)) {
        console.log("The tree is balanced.");
    } else {
        console.log("The tree is not balanced.");
    }
})();



// Complexity Analysis
// Time Complexity: O(N^2) where N is the number of nodes in the Binary Tree. For each node in the Binary Tree, all other nodes are traversed to calculate its height, resulting in a nested traversal structure, leading to O(N) operations for each of the N nodes, hence O(N * N) = O(N^2).

// Space Complexity: O(N), because of the recursive stack space.



//Optimall

https://static.takeuforward.org/premium/Binary%20Trees/Medium%20Problems/Check%20for%20balanced%20binary%20tree/-T3tdbClD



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

class Solution {
    // Function to check if the tree is balanced
    isBalanced(root) {
        // Helper function to calculate the height of the tree
        const dfsHeight = (root) => {
            // Base case: if the current node is null,
            // return 0 (height of an empty tree)
            if (root === null) return 0;

            // Recursively calculate the height of the left subtree
            const leftHeight = dfsHeight(root.left);
            // If the left subtree is unbalanced,
            // propagate the unbalance status
            if (leftHeight === -1) return -1;

            // Recursively calculate the height of the right subtree
            const rightHeight = dfsHeight(root.right);
            // If the right subtree is unbalanced,
            // propagate the unbalance status
            if (rightHeight === -1) return -1;

            // Check if the difference in height between left and right subtrees is greater than 1
            // If it's greater, the tree is unbalanced,
            // return -1 to propagate the unbalance status
            if (Math.abs(leftHeight - rightHeight) > 1) return -1;

            // Return the maximum height of left and right subtrees, adding 1 for the current node
            return Math.max(leftHeight, rightHeight) + 1;
        }

        // Check if the tree's height difference between subtrees is less than 2
        // If not, return false; otherwise, return true
        return dfsHeight(root) !== -1;
    }
}

// Main function
function main() {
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

    // Checking if the tree is balanced
    if (solution.isBalanced(root)) {
        console.log("The tree is balanced.");
    } else {
        console.log("The tree is not balanced.");
    }
}

// Execute the main function
main();


// Complexity Analysis
// Time Complexity: O(N) where N is the number of nodes in the Binary Tree.

// Space Complexity: O(N) because of recursive stack space used.