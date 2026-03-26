// Inorder Traversal
// 100
// Easy
// Companies
// Hint
// IFQ
// Given root of binary tree, return the Inorder traversal of the binary tree.


// Examples:
// Input : root = [1, 4, null, 4, 2]

// Output : [4, 4, 2, 1]

// Explanation :

https://static.takeuforward.org/content/ProblemSetter-yZsk_psr



// Input : root = [1, null, 2, 3]

// Output : [1, 3, 2]

// Explanation :

https://static.takeuforward.org/content/ProblemSetter-YbAPZ5Ug



// Input : root = [5, 1, 2, 8, null, 4, 5, null, 6]

// Output:
// [5, 1, 2, 8, 4, 5, 6]
// [5, 1, 8, 6, 2, 4, 5]
// [8, 6, 1, 5, 4, 2, 5]
// [6, 8, 1, 4, 5, 2, 5]

// Submit
// Constraints:
// 1 <= Number of Nodes <= 100
// -100 Node.val <= 100

// Similar Problems

// Hint 1
// Since inorder traversal first visits the left subtree, we use a stack to store nodes while traversing left.

// Hint 2
// Push nodes onto the stack while moving left, process them, then move to their right child.





//Recursive Approach


https://static.takeuforward.org/premium/Binary%20Trees/Theory%20and%20Traversals/Inorder%20Traversal/-JnU8zF70


// TreeNode structure for the binary tree
class TreeNode {
    constructor(val) {
        this.data = val;
        this.left = null;
        this.right = null;
    }
}

class Solution {
    // Function to perform inorder traversal
    // of the tree and store values in 'arr'
    recursiveInorder(root, arr) {
        // If the current Tree is NULL (base case for recursion), return
        if (root === null) {
            return;
        }
        // Recursively traverse the left subtree
        this.recursiveInorder(root.left, arr);
        // Push the current TreeNode's value into the vector
        arr.push(root.data);
        // Recursively traverse the right subtree
        this.recursiveInorder(root.right, arr);
    }

    // Function to initiate inorder traversal and return the resulting vector
    inorder(root) {
        // Create an empty vector to store inorder traversal values
        const arr = [];
        // Call the inorder traversal function
        this.recursiveInorder(root, arr);
        // Return the resulting vector containing inorder traversal values
        return arr;
    }
}

// Main function
function main() {
    // Creating a sample binary tree
    const root = new TreeNode(1);
    root.left = new TreeNode(2);
    root.right = new TreeNode(3);
    root.left.left = new TreeNode(4);
    root.left.right = new TreeNode(5);

    const sol = new Solution();
    // Getting inorder traversal
    const result = sol.inorder(root);

    // Displaying the inorder traversal result
    console.log("Inorder Traversal: ", result.join(" "));
}

main();




// Complexity Analysis
// Time Complexity O(N) where n is the number of nodes in the tree due to traversal of each node once

// SpaceComplexity O(h) where h is the height of the tree for the recursion stack, plus O(n) for the output array




//Iterative Approch


// Define the TreeNode structure
class TreeNode {
    constructor(val) {
        this.data = val;
        this.left = null;
        this.right = null;
    }
}

class Solution {
    // Function to perform inorder traversal
    // of a binary tree iteratively
    inorder(root) {
        // Initialize a stack to track nodes
        const st = [];
        // Start from the root node
        let node = root;
        // Initialize an array to store
        // inorder traversal result
        const inorder = [];

        // Start an infinite
        // loop for traversal
        while (true) {
            // If the current node is not NULL
            if (node !== null) {
                // Push the current
                // node to the stack
                st.push(node);
                // Move to the left child
                // of the current node
                node = node.left;
            } else {
                // If the stack is empty,
                // break the loop
                if (st.length === 0) {
                    break;
                }
                // Retrieve a node from the stack
                node = st.pop();
                // Add the node's value to
                // the inorder traversal list
                inorder.push(node.data);
                // Move to the right child
                // of the current node
                node = node.right;
            }
        }
        // Return the inorder
        // traversal result
        return inorder;
    }
}

// Creating a binary tree
const root = new TreeNode(1);
root.left = new TreeNode(2);
root.right = new TreeNode(3);
root.left.left = new TreeNode(4);
root.left.right = new TreeNode(5);

// Initializing the Solution class
const sol = new Solution();

// Getting the inorder traversal
const result = sol.inorder(root);

// Displaying the inorder traversal result
console.log("Inorder Traversal:", result);



// Complexity Analysis
// Time Complexity O(N) since each node is processed once in a binary tree

// SpaceComplexity O(h) where h is the height of the binary tree, for the stack and the result list