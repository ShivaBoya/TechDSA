// LCA in BT
// 100
// Hard
// Companies
// Hint
// IFQ
// Given a root of binary tree, find the lowest common ancestor (LCA) of two given nodes (p, q) in the tree.



// The lowest common ancestor is defined between two nodes p and q as the lowest node in T that has both p and q as descendants (where we allow a node to be a descendant of itself).


// Examples:
// Input : root = [3, 5, 1, 6, 2, 0, 8, null, null, 7, 4] , p = 5, q = 1

// Output : 3

// Explanation :

https://static.takeuforward.org/content/ProblemSetter-bFSPuLgF

// Input : root = [3, 5, 1, 6, 2, 0, 8, null, null, 7, 4] , p = 5, q = 4

// Output : 5

// Explanation :
https://static.takeuforward.org/content/ProblemSetter-fPJukq_V


// Input : root = [7, 1, 2, 8, 10, 4, 5, null, 6], p = 6, q = 10

// Output:
// 5
// 1
// 7
// 6

// Submit
// Constraints:
// 2 <= Number of Nodes <= 105
// -106 <= node.val <= 106
// All values in tree are unique.

// Similar Problems

// Hint 1
// Recursively search the left subtree for p and q. Recursively search the right subtree for p and q.

// Hint 2
// If both left and right subtrees return non-null values, then the current node is the LCA because p and q are in different subtrees. If only one subtree returns a non-null value, return that subtree’s value (it means both p and q are




https://static.takeuforward.org/premium/Binary%20Trees/FAQs/LCA%20in%20BT/-K8pkE6yp


// Definition for a binary tree node.
class TreeNode {
    constructor(val = 0, left = null, right = null) {
        this.data = val;
        this.left = left;
        this.right = right;
    }
}

class Solution {
    lowestCommonAncestor(root, p, q) {
        // Base case
        if (root === null || root === p || root === q) {
            return root;
        }
        
        // Search in left and right subtrees
        let left = this.lowestCommonAncestor(root.left, p, q);
        let right = this.lowestCommonAncestor(root.right, p, q);
        
        // Result
        if (left === null) {
            return right;
        } else if (right === null) {
            return left;
        } else { // Both left and right are not null, we found our result
            return root;
        }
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

let solution = new Solution();
let p = root.left; // Node with value 5
let q = root.right; // Node with value 1

let lca = solution.lowestCommonAncestor(root, p, q);
console.log("Lowest Common Ancestor:", lca.data);




// Complexity Analysis
// Time complexity: O(N) where n is the number of nodes.

// Space complexity: O(N), auxiliary space.




