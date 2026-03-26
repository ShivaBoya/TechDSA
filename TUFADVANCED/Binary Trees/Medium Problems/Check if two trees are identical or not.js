// Check if two trees are identical or not
// 100
// Medium
// Companies
// Hint
// IFQ
// Given the roots of two binary trees p and q, write a function to check if they are the same or not.



// Two binary trees are considered the same if they are structurally identical, and the nodes have the same value.


// Examples:
// Input : p = [1, 2, 3] , q = [1, 2, 3]

// Output : true

// Explanation : Both trees images are shown below

https://static.takeuforward.org/content/ProblemSetter-hF_hLlOD
https://static.takeuforward.org/content/ProblemSetter-SM8Sx6kZ






// Input : p = [1, 2, 1] , q = [1, 1, 2]

// Output : false

// Explanation : Both trees images are shown below

https://static.takeuforward.org/content/ProblemSetter-ZP4iKHEz
https://static.takeuforward.org/content/ProblemSetter-D4Rbxpht






// Input : p = [5, 1, 2, 8, null, null, 5, null, 4, null, null, 7 ], q = [5, 1, 2, 8, null, null, 4, null, 5, null, null, 7 ]

// Output:
// false
// true

// Submit
// Constraints:
// 1 <= Number of Nodes <= 100
// -104 <= Node.val <= 104

// Similar Problems

// Hint 1
// An iterative DFS approach can be implemented using a stack to simulate recursion. Each time we pop a node pair (p, q), we compare their values and push their left and right children back onto the stack for further comparison.




https://static.takeuforward.org/premium/Binary%20Trees/Medium%20Problems/Check%20if%20two%20trees%20are%20identical%20or%20not/-YcU1UMUX





// Definition of a binary tree node  
class TreeNode {
    constructor(val = 0, left = null, right = null) {
        this.data = val;
        this.left = left;
        this.right = right;
    }
}

class Solution {
    isSameTree(p, q) {
        // If both nodes are null, the trees are the same
        if (!p && !q) {
            return true;
        }

        // If one of the nodes is null, the trees are not the same
        if (!p || !q) {
            return false;
        }

        // If the values of the nodes are different, the trees are not the same
        if (p.data !== q.data) {
            return false;
        }

        // Recursively check the left and right subtrees
        return this.isSameTree(p.left, q.left) && this.isSameTree(p.right, q.right);
    }
}

// Example usage
const solution = new Solution();

// Creating two sample trees
const tree1 = new TreeNode(1);
tree1.left = new TreeNode(2);
tree1.right = new TreeNode(3);

const tree2 = new TreeNode(1);
tree2.left = new TreeNode(2);
tree2.right = new TreeNode(3);

// Checking if the trees are identical
const result = solution.isSameTree(tree1, tree2);
console.log("Are the trees identical? ", result);  // Output: true



// Complexity Analysis
// Time Complexity: O(N) Visit each node exactly once during the traversal, where N is the number of nodes in the tree.

// Space Complexity: O(h) The space complexity is determined by the recursion stack, which can go as deep as the height of the tree h.