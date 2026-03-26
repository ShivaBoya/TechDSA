// Check for symmetrical BTs
// 100
// Medium
// Companies
// Hint
// IFQ
// Given the root of a binary tree, check whether it is a mirror of itself (i.e., symmetric around its center).


// Examples:
// Input : root = [1, 2, 2, 3, 4, 4, 3]

// Output : true

// Explanation :
https://static.takeuforward.org/content/ProblemSetter-xz280fOG


// Input : root = [1, 2, 2, null, 3, null, 3]

// Output : false

// Explanation : When a straight line is drawn through the root node and the tree is folded around it, the rightmost node 3 is overlapped with null node and the node 3 present at left of root node is overlapped with null nodes.

// So both node 3 in tree does not show symmetric behaviour.

https://static.takeuforward.org/content/ProblemSetter-C3w4YXKm

// Input: root = [1, 2, 3]

https://static.takeuforward.org/content/ProblemSetter-3XcrMCZG

// Output:
// true
// false

// Submit
// Constraints:
// 1<= Number of Nodes <= 104
// -100 <= Node.val <= 100

// Similar Problems

// Hint 1
// A recursive approach naturally fits this problem. Check if both the left and right children exist. Ensure that their values are equal and recursively compare

// Hint 2
// An iterative approach can be implemented using a queue (BFS) or stack (DFS) by processing nodes in pairs. Instead of recursion, push nodes into a queue in mirror order and check symmetry level by level.

https://static.takeuforward.org/premium/Binary%20Trees/Medium%20Problems/Check%20for%20symmetrical%20BTs/-BejZ_U9M
// Definition for a binary tree node.
 class TreeNode {
     constructor(val = 0, left = null, right = null) {
         this.data = val;
         this.left = left;
         this.right = right;
     }
 }

class Solution {
    isSymmetric(root) {
        if (!root) {
            return true; // An empty tree is symmetric
        }
        return this.symmetry(root.left, root.right);
    }

    symmetry(left, right) {
        if (!left && !right) {
            return true; // Both nodes are null, so symmetric
        }

        if (!left || !right) {
            return false; // One of the nodes is null, so not symmetric
        }

        if (left.data !== right.data) {
            return false; // The values of the nodes do not match, so not symmetric
        }

        // Recursively check the children of the nodes
        return this.symmetry(left.left, right.right) && this.symmetry(left.right, right.left);
    }
}

// Example usage
const solution = new Solution();

// Create a sample tree: 1, 2, 2, 3, 4, 4, 3
const root = new TreeNode(1);
root.left = new TreeNode(2);
root.right = new TreeNode(2);
root.left.left = new TreeNode(3);
root.left.right = new TreeNode(4);
root.right.left = new TreeNode(4);
root.right.right = new TreeNode(3);

// Test the symmetric tree
console.log(solution.isSymmetric(root)); // Output: true




// Complexity Analysis
// Time complexity: O(N) This is because there are N number of nodes in the binary tree each node is traversed once to check for symmetry.

// Space complexity : O(h) This is because the maximum depth of the recursion stack is equal to the height of the tree.