// Right/Left View of BT
// 100
// Medium
// Companies
// Hint
// IFQ
// Assuming standing on the right side of a binary tree and given its root, return the values of the nodes visible, arranged from top to bottom.


// Examples:
// Input : root = [1, 2, 3, null, 5, null, 4]

// Output : [1, 3, 4]

// Explanation :

https://static.takeuforward.org/content/ProblemSetter-Pc0hbDIa

// Input : root = [1, 2, 3, 6, 5, 8, 4]

// Output : [1, 3, 4]

// Explanation :

https://static.takeuforward.org/content/ProblemSetter-eG7sS1fB

// Input : root = [5, 1, 2, 8, null, 4, 5, null, 6]

// Output:
// [5, 2, 5, 6]
// [5, 5, 2, 6]
// [5, 5, 6, 2]
// [5, 2, 6, 5]

// Submit
// Constraints:
// 1 <= Number of Nodes <= 104
// -103 <= Node.val <= 103

// Similar Problems

// Hint 1
// Use a queue to process nodes level by level, keeping track of their depth. At each level, store only the last node encountered in that level (i.e., the rightmost node). Process the right child first, then the left child, ensuring that the rightmost node is encountered first.

// Hint 2
// Maintain a list (right_view[]) where right_view[level] stores the rightmost node at that level. The right_view list contains nodes arranged from top to bottom, forming the right-side view of the tree.

https://static.takeuforward.org/premium/Binary%20Trees/FAQs/Right/Left%20View%20of%20BT/left%20side%20view%20-%201.png-1Y0EtXLW
https://static.takeuforward.org/premium/Binary%20Trees/FAQs/Right/Left%20View%20of%20BT/left%20side%20view%20-%202.png-fsdPFNF3
https://static.takeuforward.org/premium/Binary%20Trees/FAQs/Right/Left%20View%20of%20BT/left%20side%20view%20-%203.png-nNjHpbHG
https://static.takeuforward.org/premium/Binary%20Trees/FAQs/Right/Left%20View%20of%20BT/left%20side%20view%20-%204.png-EIWHccdK
https://static.takeuforward.org/premium/Binary%20Trees/FAQs/Right/Left%20View%20of%20BT/left%20side%20view%20-%205.png-E_qdJAhn


// Definition for a binary tree node.
class TreeNode {
    constructor(val = 0, left = null, right = null) {
        this.data = val;
        this.left = left;
        this.right = right;
    }
}

class Solution {
    // Function to return the Right view of the binary tree
    rightSideView(root) {
        let res = [];

        // Get the level order traversal of the tree
        let levelTraversal = this.levelOrder(root);

        // Iterate through each level and add the last element to the result
        for (let level of levelTraversal) {
            res.push(level[level.length - 1]);
        }

        return res;
    }

    // Function to return the Left view of the binary tree
    leftSideView(root) {
        let res = [];

        // Get the level order traversal of the tree
        let levelTraversal = this.levelOrder(root);

        // Iterate through each level and add the first element to the result
        for (let level of levelTraversal) {
            res.push(level[0]);
        }

        return res;
    }

    // Function that returns the level order traversal of a Binary tree 
    levelOrder(root) {
        let ans = [];

        // Return an empty array if the tree is empty
        if (!root) {
            return ans;
        }

        // Use a queue to perform level order traversal
        let q = [];
        q.push(root);

        while (q.length > 0) {
            let size = q.length;
            let level = [];

            // Process each node in the current level
            for (let i = 0; i < size; i++) {
                let top = q.shift();
                level.push(top.data);

                // Enqueue the left child if it exists
                if (top.left !== null) {
                    q.push(top.left);
                }

                // Enqueue the right child if it exists
                if (top.right !== null) {
                    q.push(top.right);
                }
            }

            // Add the current level to the result
            ans.push(level);
        }

        return ans;
    }
}

// Main function to test the functionality
(function main() {
    // Creating a sample binary tree
    let root = new TreeNode(1);
    root.left = new TreeNode(2);
    root.left.left = new TreeNode(4);
    root.left.right = new TreeNode(10);
    root.left.left.right = new TreeNode(5);
    root.left.left.right.right = new TreeNode(6);
    root.right = new TreeNode(3);
    root.right.right = new TreeNode(10);
    root.right.left = new TreeNode(9);

    let solution = new Solution();

    // Get the Right View traversal
    let rightView = solution.rightSideView(root);

    // Print the result for Right View
    console.log("Right View Traversal:", rightView.join(" "));

    // Get the Left View traversal
    let leftView = solution.leftSideView(root);

    // Print the result for Left View
    console.log("Left View Traversal:", leftView.join(" "));
})();





// Complexity Analysis
// Time Complexity: O(N): Each node in the binary tree is processed exactly once, either enqueued or dequeued, resulting in a linear time complexity relative to the number of nodes, N.

// Space Complexity: O(N): The space complexity is determined by the maximum number of nodes stored in the queue at any point during the traversal. In the worst case, this could be all nodes of the last level of the binary tree, which could amount to N/2 nodes.