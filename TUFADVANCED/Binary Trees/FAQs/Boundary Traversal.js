// Boundary Traversal
// 100
// Medium
// Companies
// Hint
// IFQ
// Given a root of Binary Tree, perform the boundary traversal of the tree. 



// The boundary traversal is the process of visiting the boundary nodes of the binary tree in the anticlockwise direction, starting from the root.



// The boundary of a binary tree is the concatenation of the root, the left boundary, the leaves ordered from left-to-right, and the reverse order of the right boundary.

// The left boundary is the set of nodes defined by the following:

// The root node's left child is in the left boundary. If the root does not have a left child, then the left boundary is empty.
// If a node in the left boundary and has a left child, then the left child is in the left boundary.
// If a node is in the left boundary, has no left child, but has a right child, then the right child is in the left boundary.
// The leftmost leaf is not in the left boundary.
// The right boundary is similar to the left boundary, except it is the right side of the root's right subtree. Again, the leaf is not part of the right boundary, and the right boundary is empty if the root does not have a right child.


// Examples:
// Input : root = [1, 2, 3, 4, 5, 6, 7, null, null, 8, 9]

// Output : [1, 2, 4, 8, 9, 6, 7, 3]

// Explanation :
https://static.takeuforward.org/content/ProblemSetter-HG4THe8L


// Input : root = [1, 2, null, 4, 9, 6, 5, 3, null, null, null, null, null, 7, 8]

// Output : [1, 2, 4, 6, 5, 7, 8]

// Explanation :
https://static.takeuforward.org/content/ProblemSetter-o0-6k-B_


// Input : root = [5, 1, 2, 8, null, 4, 5, null, 6]

// Output:
// [5, 1, 6, 8, 4, 5, 2]
// [5, 1, 4, 6, 8, 5, 2]
// [5, 1, 5, 4, 6, 8, 2]
// [5, 1, 8, 6, 4, 5, 2]

// Submit
// Constraints:
// 1 <= Number of Nodes <= 104
// -103 <= Node.val <= 103

// Similar Problems

// Hint 1
// Start from the left child of the root. Move down the left subtree, collecting the first node encountered at each level. Stop when a leaf node is reached (do not include leaves in this step).

// Hint 2
// Start from the right child of the root. Move down the right subtree, collecting the first node encountered at each level. Do not include leaves. Store the values in reverse order before adding them to the final result.

https://static.takeuforward.org/premium/Binary%20Trees/FAQs/Boundary%20Traversal/-KnrdK8Qo
https://static.takeuforward.org/premium/Binary%20Trees/FAQs/Boundary%20Traversal/-3D-D5JMs
https://static.takeuforward.org/premium/Binary%20Trees/FAQs/Boundary%20Traversal/-nuk-TdcS
https://static.takeuforward.org/premium/Binary%20Trees/FAQs/Boundary%20Traversal/-VXtlZdKL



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
    // Function to check if a node is a leaf
    isLeaf(root) {
        return !root.left && !root.right;
    }

    // Function to add the left boundary of the tree
    addLeftBoundary(root, res) {
        let curr = root.left;
        while (curr) {
            if (!this.isLeaf(curr)) {
                res.push(curr.data);
            }
            if (curr.left) {
                curr = curr.left;
            } else {
                curr = curr.right;
            }
        }
    }

    // Function to add the right boundary of the tree
    addRightBoundary(root, res) {
        let curr = root.right;
        const temp = [];
        while (curr) {
            if (!this.isLeaf(curr)) {
                temp.push(curr.data);
            }
            if (curr.right) {
                curr = curr.right;
            } else {
                curr = curr.left;
            }
        }
        for (let i = temp.length - 1; i >= 0; --i) {
            res.push(temp[i]);
        }
    }

    // Function to add the leaves of the tree
    addLeaves(root, res) {
        if (this.isLeaf(root)) {
            res.push(root.data);
            return;
        }
        if (root.left) {
            this.addLeaves(root.left, res);
        }
        if (root.right) {
            this.addLeaves(root.right, res);
        }
    }

    // Main function to perform the boundary traversal of the binary tree
    boundary(root) {
        const res = [];
        if (!root) {
            return res;
        }
        if (!this.isLeaf(root)) {
            res.push(root.data);
        }

        this.addLeftBoundary(root, res);
        this.addLeaves(root, res);
        this.addRightBoundary(root, res);

        return res;
    }
}

// Helper function to print the result
function printResult(result) {
    for (const val of result) {
        console.log(val);
    }
}

// Creating a sample binary tree
const root = new TreeNode(1);
root.left = new TreeNode(2);
root.right = new TreeNode(3);
root.left.left = new TreeNode(4);
root.left.right = new TreeNode(5);
root.right.left = new TreeNode(6);
root.right.right = new TreeNode(7);

const solution = new Solution();

// Get the boundary traversal
const result = solution.boundary(root);

// Print the result
console.log("Boundary Traversal: ");
printResult(result);






// Complexity Analysis
// Time Complexity: O(N) where N is the number of nodes in the Binary Tree. This is due to traversing the left boundary, bottom nodes, and right boundary sequentially, each operation being at most O(N).

// Space Complexity: O(N) for storing boundary nodes and auxiliary recursion stack space in the worst-case scenario of a skewed tree.
