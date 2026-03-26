// Check if a tree is a BST or not
// 100
// Medium
// Companies
// Hint
// IFQ
// Given the root node of a binary tree. Return true if the given binary tree is a binary search tree(BST) else false.



// A valid BST is defined as follows:

// The left subtree of a node contains only nodes with key strictly less than the node's key.
// The right subtree of a node contains only nodes with key strictly greater than the node's key.
// Both the left and right subtrees must also be binary search trees.

// Examples:
// Input : root = [5, 3, 6, 2, 4, null, 7]

// Output : true

// Explanation : Below is image of the given tree.

https://static.takeuforward.org/content/ProblemSetter-DDCNyKoE

// Input : root = [5, 3, 6, 4, 2, null, 7]

// Output : false

// Explanation : Below is image of the given tree.

// The node 4 and node 2 violates the BST rule of smaller to left and larger to right.

https://static.takeuforward.org/content/ProblemSetter-GETEpN6F

// Input : root = [2, 1, 3]

// Output:
// true
// false

// Submit
// Constraints:
// 1 <= Number of Nodes <= 104
// -231 <= Node.val <= 231 - 1

// Hint 1
// Recursively check. The left subtree must be within (min_val, root.val). The right subtree must be within (root.val, max_val). If a node violates the constraint, return False.

// Hint 2
// "Perform inorder traversal (Left → Root → Right). Store previous node value while traversing. If current node value ≤ previous node value, return False."



https://static.takeuforward.org/premium/Binary%20Search%20Trees/Medium/Check%20if%20a%20tree%20is%20a%20BST%20or%20not/-eQWaWTv8






 // Definition for a binary tree node.
  class TreeNode {
       constructor(val = 0, left = null, right = null){
           this.data = val;
           this.left = left;
           this.right = right;
       }
  }
 

class Solution {
    isBST(root) {
        // Helper function to validate the BST
        const validate = (node, min, max) => {
            // Base case: if the node is null, return true
            if (node === null) return true;
            
            // Check if the node's value falls within the valid range
            if (node.data <= min || node.data >= max) return false;
            
            // Recursively validate the left subtree
            // Update the max value to the current node's value
            const leftIsValid = validate(node.left, min, node.data);
            
            // Recursively validate the right subtree
            // Update the min value to the current node's value
            const rightIsValid = validate(node.right, node.data, max);
            
            // Both subtrees must be valid for the tree to be a BST
            return leftIsValid && rightIsValid;
        };
        
        // Initial call with the full range of values
        return validate(root, -Infinity, Infinity);
    }
}

// Main method for testing
const root = new TreeNode(7);
root.left = new TreeNode(5);
root.right = new TreeNode(10);
root.left.left = new TreeNode(3);
root.left.right = new TreeNode(6);
root.right.left = new TreeNode(4);
root.right.right = new TreeNode(15);

const solution = new Solution();
console.log(solution.isBST(root)); // Output: false





// Complexity Analysis
// Time Complexity O(N), Each node in the tree is visited once during the inorder traversal.

// Space Complexity O(N), The recursive call stack can go up to the depth of the tree and the ans list can also store N elements in the worst case.


