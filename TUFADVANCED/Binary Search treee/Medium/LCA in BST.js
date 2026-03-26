// LCA in BST
// 100
// Medium
// Companies
// Hint
// IFQ
// Given the root node of a binary search tree (BST) and two node values p,q.

// Return the lowest common ancestors(LCA) of the two nodes in BST.


// Examples:
// Input : root = [5, 3, 6, 2, 4, null, 7] , p = 2, q = 4

// Output : [3]

// Explanation : Below is image of the BST

https://static.takeuforward.org/content/ProblemSetter-R7f_VyjM

// Input : root = [5, 3, 6, 2, 4, null, 7] , p = 2, q = 7

// Output : [5]

// Explanation : Below is image of the BST
https://static.takeuforward.org/content/ProblemSetter-WMGru_wO


// Input : root = [2, 1, 4, null, null, 3, 6] , p = 1, q = 6

// Output:
// 1
// 2
// 6
// 3

// Submit
// Constraints:
// 1 <= Number of Nodes <= 104
// 1 <= Node.val <= 105
// All values in BST are unique.
// The values p and q are always present in the given BST.

// Similar Problems

// Hint 1
// "If both p and q are smaller than root.val, LCA must be in the left subtree: LCA(root,p,q)=LCA(root.left,p,q)if p.val,q.valroot.val Otherwise, root is the split point, meaning root is the LCA."

// Hint 2
// "By Iterative Approach (Optimized for Space) Start at the root and traverse down the BST until you find the split point. The first node where p and q are on different sides is the LCA."
https://static.takeuforward.org/premium/Binary%20Search%20Trees/Medium/LCA%20in%20BST/LCABrute1.drawio.png-6XTH404T
https://static.takeuforward.org/premium/Binary%20Search%20Trees/Medium/LCA%20in%20BST/LCABrute2.drawio.png-CZKe_ST4
https://static.takeuforward.org/premium/Binary%20Search%20Trees/Medium/LCA%20in%20BST/LCABrute2.drawio%20(1).png-aRudqOdz
https://static.takeuforward.org/premium/Binary%20Search%20Trees/Medium/LCA%20in%20BST/LCABrute4.drawio.png-WM4oXp15
https://static.takeuforward.org/premium/Binary%20Search%20Trees/Medium/LCA%20in%20BST/LCABrute5.drawio.png-3PRH56Ok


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
    getPath(root, path, x) {
        // Base case: If the current node is null, return false
        if (root === null) {
            return false;
        }

        // Add the current node's value to the path
        path.push(root.data);

        // If the current node's value is equal to the target value 'x', return true
        if (root.data === x) {
            return true;
        }

        // Recursively search for the target value 'x' in the left and right subtrees
        if (this.getPath(root.left, path, x) || this.getPath(root.right, path, x)) {
            return true;
        }

        // If the target value 'x' is not found in the current path, backtrack
        path.pop();
        return false;
    }

    lca(root, p, q) {
        const path1 = [];
        const path2 = [];

        // Find paths from the root to the given nodes
        if (!this.getPath(root, path1, p) || !this.getPath(root, path2, q)) {
            return null;
        }

        // Find the last common element in the paths
        let i = 0;
        while (i < path1.length && i < path2.length && path1[i] === path2[i]) {
            i++;
        }

        // The last common element is the LCA
        return new TreeNode(path1[i - 1]);
    }
}

// Example usage
const main = () => {
    // Create a sample binary tree
    const root = new TreeNode(3);
    root.left = new TreeNode(5);
    root.right = new TreeNode(1);
    root.left.left = new TreeNode(6);
    root.left.right = new TreeNode(2);
    root.right.left = new TreeNode(0);
    root.right.right = new TreeNode(8);
    root.left.right.left = new TreeNode(7);
    root.left.right.right = new TreeNode(4);

    const sol = new Solution();

    // Find the LCA of nodes with values 5 and 1
    let ans = sol.lca(root, 5, 1);
    if (ans !== null) {
        console.log("LCA(5, 1) =", ans.data);
    } else {
        console.log("LCA(5, 1) is not present in the tree");
    }

    // Find the LCA of nodes with values 5 and 4
    ans = sol.lca(root, 5, 4);
    if (ans !== null) {
        console.log("LCA(5, 4) =", ans.data);
    } else {
        console.log("LCA(5, 4) is not present in the tree");
    }
};

main();






// Complexity Analysis
// Time Complexity O(N + log(2N)), where N is the number of nodes. Finding the root-to-node paths using DFS is O(N), and iterating through arrays is O(min(P1, P2)).

// Space Complexity O(log2 N) due to storing root-to-node paths and the recursion stack during DFS. The height of the tree (log2(N)) determines the space required for arrays and the maximum depth of the recursion stack.