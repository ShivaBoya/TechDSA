// Pre, Post, Inorder in one traversal
// 100
// Easy
// Companies
// Hint
// IFQ
// Given a binary tree with root node. Return the In-order,Pre-order and Post-order traversal of the binary tree.


// Examples:
// Input : root = [1, 3, 4, 5, 2, 7, 6 ]

// Output : [ [5, 3, 2, 1, 7, 4, 6] , [1, 3, 5, 2, 4, 7, 6] , [5, 2, 3, 7, 6, 4, 1] ]

// Explanation : The In-order traversal is [5, 3, 2, 1, 7, 4, 6].

// The Pre-order traversal is [1, 3, 5, 2, 4, 7, 6].

// The Post-order traversal is [5, 2, 3, 7, 6, 4, 1].

https://static.takeuforward.org/content/ProblemSetter-rOlkMuo4



// Input : root = [1, 2, 3, null, null, null, 6 ]

// Output : [ [2, 1, 3, 6] , [1, 2, 3, 6] , [2, 6, 3, 1] ]

// Explanation : The In-order traversal is [2, 1, 3, 6].

// The Pre-order traversal is [1, 2, 3, 6].

// The Post-order traversal is [2, 6, 3, 1].
https://static.takeuforward.org/content/ProblemSetter-OExDzFDr


// Input : root = [5, 1, 2, 8, null, 4, 5, null, 6]

// Output:
// [ [5, 1, 8, 6, 2, 4, 5], [8, 6, 1, 5, 4, 2, 5], [6, 8, 1, 4, 5, 2, 5] ]
// [ [8, 6, 1, 5, 4, 2, 5], [5, 1, 8, 6, 2, 4, 5], [6, 8, 1, 4, 5, 2, 5] ]
// [ [8, 6, 1, 5, 4, 2, 5], [6, 8, 1, 4, 5, 2, 5], [5, 1, 8, 6, 2, 4, 5] ]
// [ [5, 1, 8, 6, 2, 4, 5], [6, 8, 1, 4, 5, 2, 5], [8, 6, 1, 5, 4, 2, 5] ]

// Submit
// Constraints:
// 1 <= Number of Nodes <= 105
// 0 <= Node.val <= 105

// Similar Problems

// Hint 1
// For Preorder traversal, a stack is used to process nodes before pushing their children. Inorder traversal requires a stack to track nodes while traversing left, processing the root, and then moving right. Postorder traversal is trickier because the root must be visited last, which can be handled using two stacks or by modifying Preorder traversal.

https://static.takeuforward.org/premium/Binary%20Trees/Theory%20and%20Traversals/Pre,%20Post,%20Inorder%20in%20one%20traversal/All%20traversal%20at%20once%20-%201.png-txj7B7s0
https://static.takeuforward.org/premium/Binary%20Trees/Theory%20and%20Traversals/Pre,%20Post,%20Inorder%20in%20one%20traversal/All%20traversal%20at%20once%20-%202.png-wBgvKik-
https://static.takeuforward.org/premium/Binary%20Trees/Theory%20and%20Traversals/Pre,%20Post,%20Inorder%20in%20one%20traversal/All%20traversal%20at%20once%20-%203.png-b_mI8qLP
https://static.takeuforward.org/premium/Binary%20Trees/Theory%20and%20Traversals/Pre,%20Post,%20Inorder%20in%20one%20traversal/All%20traversal%20at%20once%20-%204.png-WEIN1kba
https://static.takeuforward.org/premium/Binary%20Trees/Theory%20and%20Traversals/Pre,%20Post,%20Inorder%20in%20one%20traversal/All%20traversal%20at%20once%20-%205.png-LOwD2K-T
https://static.takeuforward.org/premium/Binary%20Trees/Theory%20and%20Traversals/Pre,%20Post,%20Inorder%20in%20one%20traversal/All%20traversal%20at%20once%20-%206.png-1ahYjhJz
https://static.takeuforward.org/premium/Binary%20Trees/Theory%20and%20Traversals/Pre,%20Post,%20Inorder%20in%20one%20traversal/All%20traversal%20at%20once%20-%207.png-7i9d64dh
https://static.takeuforward.org/premium/Binary%20Trees/Theory%20and%20Traversals/Pre,%20Post,%20Inorder%20in%20one%20traversal/All%20traversal%20at%20once%20-%208.png-yftJ91hX


/**
 * Definition for a binary tree node.
 */
class TreeNode {
    constructor(val) {
        this.data = val;
        this.left = null;
        this.right = null;
    }
}

class Solution {
    treeTraversal(root) {
        // Arrays to store the traversals
        let pre = [], inOrder = [], post = [];

        // If the tree is empty, return empty traversals
        if (root === null) return [pre, inOrder, post];

        // Stack to maintain nodes and their traversal state
        let stack = [[root, 1]];

        while (stack.length > 0) {
            // Get the top element from the stack
            let [node, state] = stack.pop();

            // Process the node based on its state
            if (state === 1) {
                // Preorder: Add node data
                pre.push(node.data);
                // Change state to 2 (inorder) for this node
                stack.push([node, 2]);

                // Push left child onto the stack for processing
                if (node.left !== null) {
                    stack.push([node.left, 1]);
                }
            } else if (state === 2) {
                // Inorder: Add node data
                inOrder.push(node.data);
                // Change state to 3 (postorder) for this node
                stack.push([node, 3]);

                // Push right child onto the stack for processing
                if (node.right !== null) {
                    stack.push([node.right, 1]);
                }
            } else {
                // Postorder: Add node data
                post.push(node.data);
            }
        }

        // Return the traversals as an array of arrays
        return [inOrder, pre, post];
    }
}

// Main function to test the tree traversal
(function() {
    // Creating a sample binary tree
    let root = new TreeNode(1);
    root.left = new TreeNode(2);
    root.right = new TreeNode(3);
    root.left.left = new TreeNode(4);
    root.left.right = new TreeNode(5);

    let sol = new Solution();
    let traversals = sol.treeTraversal(root);

    // Print Preorder traversal
    console.log("Preorder traversal:", traversals[0].join(" "));

    // Print Inorder traversal
    console.log("Inorder traversal:", traversals[1].join(" "));

    // Print Postorder traversal
    console.log("Postorder traversal:", traversals[2].join(" "));
})();



// Complexity Analysis
// Time Complexity: O(3N), where N is the number of nodes, since each node is processed three times (preorder, inorder, postorder).

// Space Complexity: O(4N), where N is the number of nodes, due to the stack and three traversal arrays.