// Morris Preorder Traversal
// 100
// Hard
// Companies
// Hint
// IFQ
// Given root of binary tree, return the preorder traversal of the binary tree.



// Morris preorder Traversal is a tree traversal algorithm aiming to achieve a space complexity of O(1) without recursion or an external data structure.


// Examples:
// Input : root = [1, 4, null, 4 2]

// Output : [1, 4, 4, 2]

// Explanation :

https://static.takeuforward.org/content/ProblemSetter-ciEf_je5

// Input : root = [1]

// Output : [1]

// Explanation : Only root node is present.

// Input : root = [1, 4, 2, 9, null, null, 6]

// Output:
// [1, 4, 2, 9, 6]
// [1, 4, 9, 6, 2]
// [1, 4, 6, 2, 9]
// [1, 4, 9, 2, 6]

// Submit
// Constraints:
// 1 <= Number of Nodes <= 100
// -100 Node.val <= 100

// Similar Problems

// Hint 1
// If a node has a left child, find its inorder predecessor (rightmost node in the left subtree). Create a temporary link from the inorder predecessor to the current node to allow backtracking. If a node has no left child, visit it directly and move right.

// Hint 2
// Print the node before moving to the left subtree (Preorder: Root → Left → Right). If revisiting via the threaded link, remove the link and move right.



//Definition for a binary tree node.
  class TreeNode {
       constructor(val = 0, left = null, right = null){
           this.data = val;
           this.left = left;
           this.right = right;
       }
  }

class Solution {
    preorder(root) {
        // List to store the preorder traversal result
        const preorder = [];
        
        // Pointer to the current node, starting with the root
        let cur = root;
        
        /* 
        Iterate until the current node becomes null
        If the current node has no left child
        Add the value of the current node to the preorder list
        */

        while (cur !== null) {
            if (cur.left === null) {
                preorder.push(cur.data);
                cur = cur.right;
            } else {

        /* 
        If the current node has a left child create a pointer 
        to traverse to the rightmost node in the left subtree
        or until we find a node whose right child is not yet processed
        */
                let prev = cur.left;
                while (prev.right !== null && prev.right !== cur) {
                    prev = prev.right;
                }
                
        /* 
        If the right child of the rightmost node is null 
        set the right child of the rightmost node to the current node
        Add the value of the current node to the preorder list
        and move to the left child
        */
                if (prev.right === null) {
                    prev.right = cur;
                    preorder.push(cur.data);
                    cur = cur.left;
                } else {

        /*
        If the right child of the rightmost node is not null
        Reset the right child to null and move to the right child 
       */
                    prev.right = null;                   
                    cur = cur.right;
                }
            }
        }
        
        // Return the resulting preorder traversal list
        return preorder;
    }
}

// Example usage:
const root = new TreeNode(1);
root.left = new TreeNode(4);
root.left.left = new TreeNode(4);
root.left.left.left = new TreeNode(2);

const sol = new Solution();
const preorder = sol.preorder(root);





// Complexity Analysis
// Time Complexity: O(2N) where N is the number of nodes in the Binary Tree. The algorithm visits each node at most twice.

// Space Complexity: O(1) The algorithm uses constant extra space for auxiliary variables.