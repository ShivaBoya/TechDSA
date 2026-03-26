// Construct a BT from Postorder and Inorder
// 100
// Hard
// Companies
// Hint
// IFQ
// Given two integer arrays Postorder and Inorder. Where Postorder is the postorder traversal of a binary tree and Inorder is the inorder traversal of the same tree.



// Construct and return the binary tree using the postorder and inorder arrays.


// Examples:
// Input : postorder = [9, 15, 7, 20, 3] , inorder = [9, 3, 15, 20, 7]

// Output : [3, 9, 20, null, null, 15, 7]

// Explanation : The output tree is shown below.
https://static.takeuforward.org/content/ProblemSetter-rdloQxO4


// Input : postorder = [5, 6, 4, 9, 2, 3] , inorder = [5, 4, 6, 3, 2, 9]

// Output : [3, 4, 2, 5, 6, null, 9]

// Explanation : The output tree is shown below.

https://static.takeuforward.org/content/ProblemSetter-wcRUWMz1

// Input : postorder = [6, 8, 1, 4, 7, 2, 5], inorder = [8, 6, 1, 5, 4, 2, 7]

// Output:
// [5, 1, 2, 8, null, 7, 4, null, 6]
// [5, 1, 2, 8, null, 4, 7, null, 6]
// [5, 2, 1, 8, null, 4, 7, null, 6]
// [5, 2, 1, 8, null, 7, 4, null, 6]

// Submit
// Constraints:
// 1 <= Number of Nodes <= 3000
// -104 <= Node.val <= 104
// All values in the given tree are unique.
// Each value of inorder also appears in postorder.
// Postorder is guaranteed to be the postorder traversal of the tree.
// Inorder is guaranteed to be the inorder traversal of the tree.

// Hint 1
// Locate the root in the inorder array to determine: Left subtree nodes (all nodes to the left of the root in inorder). Right subtree nodes (all nodes to the right of the root in inorder).

// Hint 2
// Recursively build the left and right subtrees using the respective subarrays from postorder and inorder.


https://static.takeuforward.org/premium/Binary%20Trees/Construction%20Problems/Construct%20a%20BT%20from%20Postorder%20and%20Inorder/Construct%20BT%20from%20postorder%20and%20inorder%20traversal%20-%201.png-jwg6--id
https://static.takeuforward.org/premium/Binary%20Trees/Construction%20Problems/Construct%20a%20BT%20from%20Postorder%20and%20Inorder/Construct%20BT%20from%20postorder%20and%20inorder%20traversal%20-%202.png-i2v2y5nj
https://static.takeuforward.org/premium/Binary%20Trees/Construction%20Problems/Construct%20a%20BT%20from%20Postorder%20and%20Inorder/Construct%20BT%20from%20postorder%20and%20inorder%20traversal%20-%203.png-wlt4FUwg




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
    buildTree(inorder, postorder) {
        if (inorder.length !== postorder.length) {
            return null;
        }

        // Create a map to store the indices
        // of elements in the inorder traversal
        let hm = new Map();
        for (let i = 0; i < inorder.length; i++) {
            hm.set(inorder[i], i);
        }

        // Call the recursive function
        // to build the binary tree
        return this.buildTreePostIn(inorder, 0, inorder.length - 1, postorder, 0,
            postorder.length - 1, hm);
    }

    // Recursive function to build a binary
    // tree from inorder and postorder traversals
    buildTreePostIn(inorder, is, ie, postorder, ps, pe, hm) {
        // Base case: If the subtree
        // is empty, return null
        if (ps > pe || is > ie) {
            return null;
        }

        // Create a new TreeNode
        // with the root value from postorder
        let root = new TreeNode(postorder[pe]);

        // Find the index of the root
        // value in inorder traversal
        let inRoot = hm.get(postorder[pe]);

        // Number of nodes in the left subtree
        let numsLeft = inRoot - is;

        // Recursively build the
        // left and right subtrees
        root.left = this.buildTreePostIn(inorder, is, inRoot - 1, postorder,
            ps, ps + numsLeft - 1, hm);

        root.right = this.buildTreePostIn(inorder, inRoot + 1, ie, postorder,
            ps + numsLeft, pe - 1, hm);

        // Return the root of
        // the constructed subtree
        return root;
    }
}

// Function to print the
// inorder traversal of a tree
function printInorder(root) {
    if (!root) {
        return;
    }
    printInorder(root.left);
    process.stdout.write(root.data + " ");
    printInorder(root.right);
}

// Function to print the given array
function printArray(arr) {
    for (let num of arr) {
        process.stdout.write(num + " ");
    }
    console.log();
}

// Example input arrays
let inorder = [40, 20, 50, 10, 60, 30];
let postorder = [40, 50, 20, 60, 30, 10];

// Display the input arrays
console.log("Inorder Array:", end=" ");
printArray(inorder);

console.log("Postorder Array:", end=" ");
printArray(postorder);

let sol = new Solution();

// Build the binary tree and
// print its inorder traversal
let root = sol.buildTree(inorder, postorder);

console.log("Inorder of Unique Binary Tree Created:");
printInorder(root);
console.log();


// Complexity Analysis :
// Time Complexity : The time complexity of the algorithm is O(N) where N is the number of nodes in the Binary Tree. This is because each node is processed and visited exactly once.

// Space Complexity : The space complexity of the algorithm is O(N + log N) where N is the number of nodes in the Binary Tree.
