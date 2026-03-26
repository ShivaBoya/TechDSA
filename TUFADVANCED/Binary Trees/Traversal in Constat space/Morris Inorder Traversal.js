// Morris Inorder Traversal
// 100
// Hard
// Companies
// Hint
// IFQ
// Given root of binary tree, return the Inorder traversal of the binary tree.



// Morris Inorder Traversal is a tree traversal algorithm aiming to achieve a space complexity of O(1) without recursion or an external data structure.


// Examples:
// Input : root = [1, 4, null, 4, 2]

// Output : [4, 4, 2, 1]

// Explanation :
https://static.takeuforward.org/content/ProblemSetter--d0eP3IX


// Input : root = [1, null, 2, 3]

// Output : [1, 3, 2]

// Explanation :
https://static.takeuforward.org/content/ProblemSetter-12H2DoQ5


// Input : root = [5, 1, 2, 8, null, 4, 5, null, 6]

// Output:
// [8, 6, 1, 5, 4, 2, 5]
// [5, 1, 2, 8, 4, 5, 6]
// [5, 1, 8, 6, 2, 4, 5]
// [6, 8, 1, 4, 5, 2, 5]

// Submit
// Constraints:
// 1 <= Number of Nodes <= 100
// -100 <= Node.val <= 100

// Similar Problems

// Hint 1
// Instead of using a stack, it modifies the tree structure temporarily by creating threaded links using the rightmost node of the left subtree.

// Hint 2
// Instead of using a stack, it modifies the tree structure temporarily by creating threaded links using the rightmost node of the left subtree.






// Definition for a binary tree node.
class TreeNode {
      constructor(val = 0, left = null, right = null){
          this.data = val;
          this.left = left;
          this.right = right;
      }
 }

/**
    * This method performs an inorder traversal of a binary tree
    * using the Morris Traversal algorithm, which does not use
    * additional space for a stack or recursion.
*/

class Solution {
    getInorder(root) {
        // Array to store inorder traversal
        let inorder = []; 
        // Pointer to current node
        let cur = root;

        while (cur !== null) {
            if (cur.left === null) {
                // Add current node's value and move to right child
                inorder.push(cur.data); 
                cur = cur.right; 
            } else {
                // Find the predecessor
                let prev = cur.left; 
                while (prev.right !== null && prev.right !== cur) {
                    prev = prev.right;
                }
                /* Establish a temporary link and move to the
                left child */
                if (prev.right === null) {
                    prev.right = cur; 
                    cur = cur.left; 
                } else {
                /* Remove the temporary link, add current node's value
                and move to the right child */    
                    prev.right = null; 
                    inorder.push(cur.data); 
                    cur = cur.right; 
                }
            }
        }
        // Return inorder traversal
        return inorder; 
    }
}

// Example usage:
let root = new TreeNode(1);
root.left = new TreeNode(2);
root.right = new TreeNode(3);
root.left.left = new TreeNode(4);
root.left.right = new TreeNode(5);
root.left.right.right = new TreeNode(6);

let sol = new Solution();
let inorder = sol.getInorder(root);

console.log("Binary Tree Morris Inorder Traversal:", inorder.join(" "));




// Complexity Analysis:

// Time Complexity: O(2N), where N is the number of nodes in the Binary Tree. Each node is visited at most twice.
// Space Complexity: O(1). Morris Traversal is an in-place algorithm, using only a constant amount of extra space.
