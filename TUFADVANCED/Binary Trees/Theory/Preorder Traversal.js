// Preorder Traversal
// 100
// Easy
// Companies
// Hint
// IFQ
// Given root of binary tree, return the preorder traversal of the binary tree.


// Examples:
// Input : root = [1, 4, null, 4 2]

// Output : [1, 4, 4, 2]

// Explanation :
https://static.takeuforward.org/content/ProblemSetter--a35ZZF-


// Input : root = [1]

// Output : [1]

// Explanation : Only root node is present.

// Input : root = [5, 1, 2, 8, null, 4, 5, null, 6]

// Output:
// [5, 1, 8, 6, 2, 4, 5]
// [8, 6, 1, 5, 4, 2, 5]
// [6, 8, 1, 4, 5, 2, 5]
// [5, 1, 2, 8, 4, 5, 6]

// Submit
// Constraints:
// 1 <= Number of Nodes <= 100
// -100 <= Node.val <= 100

// Similar Problems

// Hint 1
// A stack can be used to simulate recursion by manually maintaining the order of traversal. Since the traversal visits the root first, push the root onto the stack, process it, then push its right child before left (so the left is processed first).

// Hint 2
// If the tree is empty (root is None), return an empty list. If the tree is unbalanced, the traversal should still correctly process all nodes.





//Recursive

https://static.takeuforward.org/premium/Binary%20Trees/Theory%20and%20Traversals/Preorder%20Traversal/-hO4j_l-t




// Definition for a binary tree node
class TreeNode {
    constructor(val = 0, left = null, right = null) {
        this.val = val;
        this.left = left;
        this.right = right;
    }
}

class Solution {
    // Helper function to perform preorder traversal
    func(node, ans) {
        // If the current node is null, return (base case for recursion)
        if (node === null) {
            return;
        }

        // Append the current node's value to the list
        ans.push(node.val);
        // Recursively traverse the left subtree
        this.func(node.left, ans);
        // Recursively traverse the right subtree
        this.func(node.right, ans);
    }

    // Function to initiate preorder traversal and return the resulting list
    preorder(root) {
        // Create an empty list to store preorder traversal values
        const ans = [];
        // Call the helper function with the root node and the list
        this.func(root, ans);
        // Return the resulting list containing preorder traversal values
        return ans;
    }
}

// Main function to test the preorder traversal
function main() {
    // Creating a sample binary tree
    const root = new TreeNode(1);
    root.left = new TreeNode(2);
    root.right = new TreeNode(3);
    root.left.left = new TreeNode(4);
    root.left.right = new TreeNode(5);

    // Create an instance of the Solution class
    const solution = new Solution();
    // Getting preorder traversal
    const result = solution.preorder(root);

    // Displaying the preorder traversal result
    console.log("Preorder Traversal:", result.join(" "));
}

// Run the main function to test the code
main();


// Complexity Analysis :
// Time Complexity: O(N) where N is the number of nodes in the binary tree, as each node of the binary tree is visited exactly once.

// Space Complexity: O(N) where N is the number of nodes in the binary tree, as an additional space for the array is allocated to store the values of all ‘N’ nodes of the binary tree.



//Iterative
https://static.takeuforward.org/premium/Binary%20Trees/Theory%20and%20Traversals/Preorder%20Traversal/Preorder%20-%20iterative%20-%201.png-rxRm_eZ_
https://static.takeuforward.org/premium/Binary%20Trees/Theory%20and%20Traversals/Preorder%20Traversal/Preorder%20-%20iterative%20-%202.png-ArluUDeg
https://static.takeuforward.org/premium/Binary%20Trees/Theory%20and%20Traversals/Preorder%20Traversal/Preorder%20-%20iterative%20-%203.png-Z0k1Gmrv
https://static.takeuforward.org/premium/Binary%20Trees/Theory%20and%20Traversals/Preorder%20Traversal/Preorder%20-%20iterative%20-%204.png-LpRPZpBd
https://static.takeuforward.org/premium/Binary%20Trees/Theory%20and%20Traversals/Preorder%20Traversal/Preorder%20-%20iterative%20-%205.png-J20OFKYh




class TreeNode {
    constructor(x) {
        this.data = x;
        this.left = null;
        this.right = null;
    }
}

class Solution {
    // Function to perform preorder traversal
    // of a binary tree iteratively
    preorder(root) {
        // Initialize array to store
        // the preorder traversal result
        let preorder = [];
        
        // If the root is null, return
        // an empty traversal result
        if (root === null) {
            return preorder;
        }
        
        // Create a stack to store
        // nodes during traversal
        let stack = [];
        // Push the root node
        // onto the stack
        stack.push(root);
        
        // Perform iterative preorder traversal
        while (stack.length > 0) {
            // Get the current node
            // from the top of the stack
            root = stack.pop();
            
            // Add the node's value to
            // the preorder traversal result
            preorder.push(root.data);
            
            // Push the right child
            // onto the stack if exists
            if (root.right !== null) {
                stack.push(root.right);
            }
            
            // Push the left child onto
            // the stack if exists
            if (root.left !== null) {
                stack.push(root.left);
            }
        }
        
        // Return the preorder
        // traversal result
        return preorder;
    }
}

// Creating a binary tree
let root = new TreeNode(1);
root.left = new TreeNode(2);
root.right = new TreeNode(3);
root.left.left = new TreeNode(4);
root.left.right = new TreeNode(5);

// Initializing the Solution class
let sol = new Solution();

// Getting the preorder traversal
let result = sol.preorder(root);

// Displaying the preorder traversal result
console.log("Preorder Traversal: " + result.join(" "));



// Complexity Analysis :
// Time Complexity: O(N) where N is the number of nodes in the binary tree. Every node of the binary tree is visited exactly once, and for each node, the operations performed (pushing and popping from the stack, accessing node values, etc.) are constant time operations.

// Space Complexity: O(N) where N is the number of nodes in the binary tree. This is because the stack can potentially hold all nodes in the tree when dealing with a skewed tree (all nodes have only one child), consuming space proportional to the number of nodes. In the average case or for a balanced tree, the maximum number of nodes that could be in the stack at any given time would be roughly the height of the tree, hence O(log2N).