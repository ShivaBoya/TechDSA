// Postorder Traversal
// 100
// Easy
// Companies
// Hint
// IFQ
// Given root of binary tree, return the Postorder traversal of the binary tree.


// Examples:
// Input : root = [1, 4, null, 4, 2]

// Output : [4, 2, 4, 1]

// Explanation :

https://static.takeuforward.org/content/ProblemSetter-ORvQLHw4



// Input : root = [1, null, 2, 3]

// Output : [3, 2, 1]

// Explanation :
https://static.takeuforward.org/content/ProblemSetter-11arw0oH




// Input : root = [5, 1, 2, 8, null, 4, 5, null, 6]

// Output:
// [8, 6, 1, 5, 4, 2, 5]
// [5, 1, 2, 8, 4, 5, 6]
// [5, 1, 8, 6, 2, 4, 5]
// [6, 8, 1, 4, 5, 2, 5]

// Submit
// Constraints:
// 1 <= Number of Nodes <= 100
// -100 <= Node.val <= 100

// Similar Problems

// Hint 1
// A stack can be used to simulate recursion manually. Since postorder requires processing root last, push elements in a modified preorder order. Root → Right → Left (instead of Root → Left → Right).

// Hint 2
// Use one stack and a prev pointer to track whether traversal is moving up from left or right.




//Recursive aPPROCH

https://static.takeuforward.org/premium/Binary%20Trees/Theory%20and%20Traversals/Postorder%20Traversal/-6SVePXwZ
// TreeNode structure for the binary tree
class TreeNode {
    constructor(val) {
        // Initialize the TreeNode with a value
        this.data = val;
        this.left = null;
        this.right = null;
    }
}

class Solution {
    // Function to perform postorder traversal recursively
    recursivePostorder(root, arr) {
        // Base case: if root is null, return
        if (root === null) {
            return;
        }
        // Traverse left subtree
        this.recursivePostorder(root.left, arr);
        // Traverse right subtree
        this.recursivePostorder(root.right, arr);
        // Visit the TreeNode (append TreeNode's data to the array)
        arr.push(root.data);
    }

    // Function to get the postorder traversal of a binary tree
    postorder(root) {
        // Create an array to store the traversal result
        const arr = [];
        // Perform postorder traversal starting from the root
        this.recursivePostorder(root, arr);
        // Return the postorder traversal result
        return arr;
    }
}

// Function to print the elements of an array
function printArray(arr) {
    // Iterate through the array and print each element
    console.log(arr.join(" "));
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
    // Getting postorder traversal
    const result = sol.postorder(root);

    // Printing the postorder traversal result
    console.log("Postorder traversal:", result.join(" "));
}

// Call main function
main();






//Iterative Approch
https://static.takeuforward.org/premium/Binary%20Trees/Theory%20and%20Traversals/Postorder%20Traversal/postorder-recursive-ArcrAZD9

// Definition for a binary tree node.
class TreeNode {
    constructor(val) {
        this.data = val;
        this.left = null;
        this.right = null;
    }
}

class Solution {
    // Function to perform postorder traversal on the tree
    postorder(root) {
        let result = []; // to store the result

        let nodeStack = []; // stack to process the nodes
        if (root) nodeStack.push(root); // push the root initially
        
        // Until the stack is empty 
        while (nodeStack.length > 0) {
            let node = nodeStack.pop(); // get the top node 

            result.push(node.data); // add it to the list
            
            // Add its left child if it exists
            if (node.left) nodeStack.push(node.left);
            
            // Add its right child if it exists
            if (node.right) nodeStack.push(node.right);
        }
        
        // Reverse the list to get the postorder traversal
        result.reverse();

        return result; // Return the result
    }
}

// Create a simple binary tree
let root = new TreeNode(1);
root.left = new TreeNode(2);
root.right = new TreeNode(3);
root.left.left = new TreeNode(4);
root.left.right = new TreeNode(5);
root.right.right = new TreeNode(6);

// Create Solution object and call postorder method
let sol = new Solution();
let result = sol.postorder(root);

// Print the result
console.log(result.join(" "));  // Output: 4 5 2 6 3 1



// Complexity Analysis:
// Time Complexity: O(N), where N is the number of nodes in the tree. Because traversing each nodes once takes O(N) time.

// Space Complexity: O(H), where H is the height of the tree. Due to the stack used to mimick the recursive stack behaviour.