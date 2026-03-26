// Minimum time taken to burn the BT from a given Node
// 100
// Hard
// Companies
// Hint
// IFQ
// Given a target node data and a root of binary tree. If the target is set on fire, determine the shortest amount of time needed to burn the entire binary tree.



// It is known that in 1 second all nodes connected to a given node get burned. That is its left child, right child, and parent.


// Examples:
// Input : root = [1, 2, 3, 4, null, 5, 6, null, 7]. target = 1

// Output : 3

// Explanation : The node with value 1 is set on fire.

// In 1st second it burns node 2 and node 3.

// In 2nd second it burns nodes 4, 5, 6.

// In 3rd second it burns node 7.
https://static.takeuforward.org/content/ProblemSetter-cym-RjGO


// Input : root = [1, 2, 3, null, 5, null, 4], target = 4

// Output : 4

// Explanation : The node with value 4 is set on fire.

// In 1st second it burns node 3.

// In 2nd second it burns node 1.

// In 3rd second it burns node 2.

// In 4th second it burns node 5.
https://static.takeuforward.org/content/ProblemSetter-QHqDuU5z
https://static.takeuforward.org/content/ProblemSetter-n7Zzz-kB

// Input : root = [1, 2, 3, 6, 5, 8, 4], target = 4





// Output:
// 1
// 2
// 3
// 4

// Submit
// Constraints:
// 1 <= Number of Nodes <= 104
// -105 <= Node.val <= 105
// All Node.val values are unique.

// Hint 1
// Use DFS (or BFS) to create an adjacency list representation of the tree. Each node should have references to its left child, right child, and parent to allow traversal in both directions.

// Hint 2
// Start BFS traversal from the target node (fire source). Spread fire level by level every second. Keep track of visited nodes to avoid cycles.


https://static.takeuforward.org/premium////Burn%20tree%20from%20the%20given%20node%20-%201.png-Hq4YVl4W
https://static.takeuforward.org/premium////Burn%20tree%20from%20the%20given%20node%20-%202.png-oWK-yCbm
https://static.takeuforward.org/premium////Burn%20tree%20from%20the%20given%20node%20-%201.png-Hq4YVl4W
https://static.takeuforward.org/premium////Burn%20tree%20from%20the%20given%20node%20-%204.png-zNI-PcBA
https://static.takeuforward.org/premium////Burn%20tree%20from%20the%20given%20node%20-%205.png-hzxLVAE2
https://static.takeuforward.org/premium////Burn%20tree%20from%20the%20given%20node%20-%206.png-aZe7sGeY
https://static.takeuforward.org/premium////Burn%20tree%20from%20the%20given%20node%20-%207.png-gjR7TK3e
https://static.takeuforward.org/premium////Burn%20tree%20from%20the%20given%20node%20-%208.png-aigX83kb
https://static.takeuforward.org/premium////Burn%20tree%20from%20the%20given%20node%20-%209.png-Pto0TrIK
/**
 * Definition for a binary tree node.
 */
class TreeNode {
    constructor(val = 0, left = null, right = null) {
        this.data = val;
        this.left = left;
        this.right = right;
    }
}

class Solution {
    // Method to burn the tree starting from a given node
    timeToBurnTree(root, start) {
        // Map to store parent nodes
        let mpp = new Map();
        // Get the target node (starting node for burning)
        let target = this.bfsToMapParents(root, mpp, start);
        // Find the maximum distance to burn the tree
        let maxi = this.findMaxDistance(mpp, target);
        return maxi;
    }

    // Method to map parents of all nodes using BFS
    bfsToMapParents(root, mpp, start) {
        // Queue for BFS
        let q = [root];
        let res = null;

        while (q.length > 0) {
            // Get the front node from the queue
            let node = q.shift();
            // Check if this is the start node
            if (node.data === start) {
                res = node;
            }
            // Map the left child to its parent
            if (node.left !== null) {
                mpp.set(node.left, node);
                q.push(node.left);
            }
            // Map the right child to its parent
            if (node.right !== null) {
                mpp.set(node.right, node);
                q.push(node.right);
            }
        }
        return res;
    }

    // Method to find the maximum distance to burn the tree
    findMaxDistance(mpp, target) {
        // Queue for BFS to find max distance
        let q = [target];
        // Set to check visited nodes
        let vis = new Set();
        vis.add(target);
        let maxi = 0;

        while (q.length > 0) {
            let size = q.length;
            let fl = 0;

            for (let i = 0; i < size; i++) {
                let node = q.shift();

                // Check left child
                if (node.left !== null && !vis.has(node.left)) {
                    fl = 1;
                    vis.add(node.left);
                    q.push(node.left);
                }

                // Check right child
                if (node.right !== null && !vis.has(node.right)) {
                    fl = 1;
                    vis.add(node.right);
                    q.push(node.right);
                }

                // Check parent node
                if (mpp.has(node) && !vis.has(mpp.get(node))) {
                    fl = 1;
                    vis.add(mpp.get(node));
                    q.push(mpp.get(node));
                }
            }
            // Increment max distance if any node was burned
            if (fl === 1) {
                maxi++;
            }
        }
        return maxi;
    }
}

// Main function to test the functionality
(function() {
    let sol = new Solution();

    // Create the binary tree
    let root = new TreeNode(1);
    root.left = new TreeNode(2);
    root.right = new TreeNode(3);
    root.left.left = new TreeNode(4);
    root.left.right = new TreeNode(5);
    root.right.left = new TreeNode(6);
    root.right.right = new TreeNode(7);

    let start = 4;

    // Get the time to burn the tree
    let result = sol.timeToBurnTree(root, start);
    console.log("Time to burn the tree:", result);
})();






// Complexity Analysis
// Time Complexity : O(N) where n is the number of nodes in the tree, due to BFS traversals

// SpaceComplexity : O(N) for storing the parent mapping and the visited set.