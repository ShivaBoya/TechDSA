// Print root to node path in BT
// 100
// Hard
// Companies
// Hint
// IFQ
// Given the root of a binary tree. Return all the root-to-leaf paths in the binary tree.



// A leaf node of a binary tree is the node which does not have a left and right child.


// Examples:
// Input : root = [1, 2, 3, null, 5, null, 4]

// Output : [ [1, 2, 5] , [1, 3, 4] ]

// Explanation : There are only two paths from root to leaf.

// From root 1 to 5 , 1 -> 2 -> 5.

// From root 1 to 4 , 1 -> 3 -> 4.

https://static.takeuforward.org/content/ProblemSetter-hHfCfcd8

// Input : root = [1, 2, 3, 4, 5]

// Output : [ [1, 2, 4] , [1, 2, 5] , [1, 3] ]

// Explanation :

https://static.takeuforward.org/content/ProblemSetter-w9T0EbU5

// Input : root = [1, 2, 3, 4, null, 5, 6, null, 7]

https://static.takeuforward.org/content/ProblemSetter-JU7Hm_WW

// Output:
// [ [1, 3, 4, 7], [1, 3, 5], [1, 3, 6] ]
// [ [1, 2, 4, 7], [1, 3, 6], [1, 2, 6] ]
// [ [1, 2, 4, 7], [1, 3, 5], [1, 3, 6] ]
// [ [1, 2, 4, 7], [1, 2, 4], [1, 3, 5]]

// Submit
// Constraints:
// 1 <= Number of Nodes <= 3*103
// -103 <= Node.val <= 103

// Hint 1
// Start from the root node and traverse the tree recursively. Maintain a current path list that stores nodes visited so far.

// Hint 2
// When reaching a leaf node, store the current path in the result list. Use backtracking to remove the last node when returning from recursion.

https://static.takeuforward.org/premium/Binary%20Trees/FAQs/Print%20root%20to%20note%20path%20in%20BT/-qAb6pACR


// Definition for a binary tree node.
class TreeNode {
    constructor(val = 0, left = null, right = null) {
       this.data = val;
       this.left = left;
       this.right = right;
    }
}

class Solution {
    allRootToLeaf(root) {
        // List to store all root-to-leaf paths
        const allPaths = [];
        // List to store the current path
        const currentPath = [];
        
        // Helper function to perform DFS
        const dfs = (node, path) => {
            if (node === null) {
                return; // Base case: return if the current node is null
            }
            // Add the current node's data to the path
            path.push(node.data); 

            if (node.left === null && node.right === null) {
                // Add the path to allPaths if it's a leaf node
                allPaths.push([...path]); 
            } else {
                // Recursively call the function on the left child
                dfs(node.left, path); 
                // Recursively call the function on the right child
                dfs(node.right, path); 
            }

            // Backtrack by removing the last node from the path
            path.pop(); 
        };
        
        // Start the DFS from the root node
        dfs(root, currentPath);
        
        return allPaths;
    }
}

// Example usage:
const root = new TreeNode(1);
root.left = new TreeNode(2);
root.right = new TreeNode(3);
root.left.left = new TreeNode(4);
root.left.right = new TreeNode(5);

const solution = new Solution();
console.log(solution.allRootToLeaf(root));





// Complexity Analysis
// Time Complexity : O(N) where N is the number of nodes in the binary tree. Each node of the binary tree is visited exactly once during the traversal.

// Space Complexity : O(N) where N is the number of nodes in the binary tree. This is because the stack can potentially hold all nodes in the tree when dealing with a skewed tree (all nodes have only one child), consuming space proportional to the number of nodes.