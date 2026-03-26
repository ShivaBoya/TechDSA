// Maximum Depth in BT
// 100
// Medium
// Companies
// Hint
// IFQ
// Given root of the binary tree, return its maximum depth.



// A binary tree's maximum depth is number of nodes along the longest path from from root node down to the farthest node.


// Examples:
// Input : root = [1, 2, 3, null, null, null , 6]

// Output : 3

// Explanation : The path from root node 1 to node with value 6 has maximum depth with 3 nodes along path.
https://static.takeuforward.org/content/ProblemSetter-iaO2S02r


// Input : root = [3, 9, 20, null, null, 15 , 7]

// Output : 3

// Explanation : The path from root node 3 to node with value 15 has maximum depth with 3 nodes along path.

// There exists other paths to reach the solution.
https://static.takeuforward.org/content/ProblemSetter-6P7ar26j


// Input : root = [5, 1, 2, 8, null, null, 5, null, 4, null, null, 7]

// Output:
// 3
// 4
// 5
// 6

// Submit
// Constraints:
// 1 <= Number of Nodes <= 104
// 0 <= Node.val <= 104

// Hint 1
// Since the depth of a node is determined by its deepest child, we can use a divide-and-conquer approach: the depth of a node is 1 + max(depth of left subtree, depth of right subtree). This naturally fits a recursive Depth-First Search (DFS) strategy.

// Hint 2
// An iterative approach can be used with Breadth-First Search (BFS). By using a queue, we traverse each level of the tree, counting the number of levels until we reach the last node. BFS is particularly useful for large trees since it avoids deep recursion stack issues.





//Recursive
https://static.takeuforward.org/premium/Binary%20Trees/Medium%20Problems/Maximum%20Depth%20in%20BT/-cUPI9Jn1

// Definition for a binary tree node.
function TreeNode(val) {
    this.val = val;
    this.left = this.right = null;
}

var maxDepth = function(root) {
    // Base case: if the node is null, return 0
    if (root === null) {
        return 0;
    }
    // Recursively find the depth of the left and right subtrees
    let left = maxDepth(root.left);
    let right = maxDepth(root.right);
    // The depth of the tree is 1 current node + the maximum depth of the subtrees
    return 1 + Math.max(left, right);
};

// Main method to test the function
function main() {
    // Example usage:
    let root = new TreeNode(1);
    root.left = new TreeNode(2);
    root.right = new TreeNode(3);
    root.left.left = new TreeNode(4);
    root.left.right = new TreeNode(5);
    
    console.log("Maximum Depth:", maxDepth(root));
}

main();


// Complexity Analysis:
// Time Complexity: O(N), the recursive solution visits each node once, leading to O(N) time complexity.

// Space Complexity: O(h), it uses O(h) space due to the recursive function calls on the stack, where h is the height of the tree.




//Iterative

https://static.takeuforward.org/premium/Binary%20Trees/Medium%20Problems/Maximum%20Depth%20in%20BT/Maximum%20Height%20-%20Iterative%20-%201.png-VjrAFni6
https://static.takeuforward.org/premium/Binary%20Trees/Medium%20Problems/Maximum%20Depth%20in%20BT/Maximum%20Height%20-%20Iterative%20-%202.png-pQpI7IcG
https://static.takeuforward.org/premium/Binary%20Trees/Medium%20Problems/Maximum%20Depth%20in%20BT/Maximum%20Height%20-%20Iterative%20-%203.png-eVLWe-BE
https://static.takeuforward.org/premium/Binary%20Trees/Medium%20Problems/Maximum%20Depth%20in%20BT/Maximum%20Height%20-%20Iterative%20-%204.png-WqyyaLF_
https://static.takeuforward.org/premium/Binary%20Trees/Medium%20Problems/Maximum%20Depth%20in%20BT/Maximum%20Height%20-%20Iterative%20-%205.png-f_Adc4wx



// Definition for a binary tree node.
function TreeNode(val) {
    this.val = val;
    this.left = this.right = null;
}

var maxDepth = function(root) {
    // If the tree is empty, return 0
    if (root === null) {
        return 0;
    }

    // Create a queue to hold nodes to be processed
    let q = [];
    // Push the root node into the queue
    q.push(root);
    // Initialize level to 0
    let level = 0;

    // While there are nodes in the queue
    while (q.length > 0) {
        // Get the number of nodes at the current level
        let size = q.length;

        // Process all nodes at the current level
        for (let i = 0; i < size; i++) {
            // Get the front node in the queue
            let front = q.shift();

            // Enqueue left child if it exists
            if (front.left !== null) {
                q.push(front.left);
            }

            // Enqueue right child if it exists
            if (front.right !== null) {
                q.push(front.right);
            }
        }
        // Increment level to move to the next level
        level++;
    }

    // Return the maximum depth
    return level;
};

// Main method to test the function
function main() {
    // Example usage:
    let root = new TreeNode(1);
    root.left = new TreeNode(2);
    root.right = new TreeNode(3);
    root.left.left = new TreeNode(4);
    root.left.right = new TreeNode(5);
    
    console.log("Maximum Depth:", maxDepth(root));
}

main();


// Complexity Analysis:
// Time Complexity: O(N), the iterative solution processes each node once, resulting in O(n) time complexity.

// Space Complexity: O(w), where w is the maximum width of the tree

