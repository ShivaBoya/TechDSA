// Construct a BT from Preorder and Inorder
// 100
// Hard
// Companies
// Hint
// IFQ
// Given two integer arrays preorder and inorder. Where preorder is the preorder traversal of a binary tree and inorder is the inorder traversal of the same tree.



// Construct and return the binary tree using in-order and preorder arrays.


// Examples:
// Input : preorder = [3, 9, 20, 15, 7] , inorder = [9, 3, 15, 20, 7]

// Output : [3, 9, 20, null, null, 15, 7]

// Explanation : The output tree is shown below.

https://static.takeuforward.org/content/ProblemSetter-J7OHMB3h

// Input : preorder = [3, 4, 5, 6, 2, 9] , inorder = [5, 4, 6, 3, 2, 9]

// Output : [3, 4, 2, 5, 6, null, 9]

// Explanation : The output tree is shown below.
https://static.takeuforward.org/content/ProblemSetter-2FRZ0uID


// Input : preorder = [5, 1, 8, 6, 2, 4, 7] , inorder = [8, 6, 1, 5, 4, 2, 7]

// Output:
// [5, 1, 2, 8, null, 7, 4, null, 6]
// [5, 1, 8, 2, null, 4, 7, null, 6]
// [5, 1, 2, 8, null, 4, 7, null, 6]
// [5, 1, 2, 8, null, 4, 7, 6, null]

// Submit
// Constraints:
// 1 <= Number of Nodes <= 104
// -104 <= Node.val <= 104
// All values in the given tree are unique.
// Each value of inorder also appears in preorder.
// Preorder is guaranteed to be the preorder traversal of the tree.
// Inorder is guaranteed to be the inorder traversal of the tree.

// Hint 1
// Locate the root's index in inorder. The left subtree elements are before the root index. The right subtree elements are after the root index.

// Hint 2
// Recursively Construct the Left and Right Subtrees Use sliced subarrays to pass correct values for left and right subtree construction.

https://static.takeuforward.org/premium/Binary%20Trees/Construction%20Problems/Construct%20a%20BT%20from%20Preorder%20and%20Inorder/-IiqU71nC

https://static.takeuforward.org/premium/Binary%20Trees/Construction%20Problems/Construct%20a%20BT%20from%20Preorder%20and%20Inorder/-nHLFMvxk

https://static.takeuforward.org/premium/Binary%20Trees/Construction%20Problems/Construct%20a%20BT%20from%20Preorder%20and%20Inorder/Construct%20BT%20from%20preorder%20and%20inorder%20traversal%20-%201.png-Uk7hwMT1
https://static.takeuforward.org/premium/Binary%20Trees/Construction%20Problems/Construct%20a%20BT%20from%20Preorder%20and%20Inorder/Construct%20BT%20from%20preorder%20and%20inorder%20traversal%20-%202.png-kviySWgQ
https://static.takeuforward.org/premium/Binary%20Trees/Construction%20Problems/Construct%20a%20BT%20from%20Preorder%20and%20Inorder/Construct%20BT%20from%20preorder%20and%20inorder%20traversal%20-%203.png-mpIqOwTu


// Definition for a binary tree node.
class TreeNode {
    constructor(val = 0, left = null, right = null) {
        this.data = val;
        this.left = left;
        this.right = right;
    }
}

class Solution {
    buildTree(preorder, inorder) {
        // Create a map to store indices
        // of elements in the inorder traversal
        const inMap = new Map();
        inorder.forEach((val, idx) => inMap.set(val, idx));

        // Recursive helper function to build the tree
        const build = (preStart, preEnd, inStart, inEnd) => {
            // Base case: If the start indices
            // exceed the end indices, return null
            if (preStart > preEnd || inStart > inEnd) {
                return null;
            }

            // Create a new TreeNode with value
            // at the current preorder index
            const rootVal = preorder[preStart];
            const root = new TreeNode(rootVal);

            // Find the index of the current root
            // value in the inorder traversal
            const inRoot = inMap.get(rootVal);

            // Calculate the number of
            // elements in the left subtree
            const numsLeft = inRoot - inStart;

            // Recursively build the left subtree
            root.left = build(preStart + 1, preStart + numsLeft, inStart, inRoot - 1);

            // Recursively build the right subtree
            root.right = build(preStart + numsLeft + 1, preEnd, inRoot + 1, inEnd);

            // Return the current root node
            return root;
        };

        // Call the helper function to build the tree
        return build(0, preorder.length - 1, 0, inorder.length - 1);
    }

    // Function to print the
    // inorder traversal of a tree
    printInorder(root) {
        if (root) {
            this.printInorder(root.left);
            process.stdout.write(root.data + " ");
            this.printInorder(root.right);
        }
    }

    // Function to print the
    // given array
    printArray(arr) {
        console.log(arr.join(" "));
    }
}

const inorder = [9, 3, 15, 20, 7];
const preorder = [3, 9, 20, 15, 7];

const sol = new Solution();

console.log("Inorder Array: ");
sol.printArray(inorder);

console.log("Preorder Array: ");
sol.printArray(preorder);

const root = sol.buildTree(preorder, inorder);

console.log("Inorder of Unique Binary Tree Created:");
sol.printInorder(root);
console.log();




// Complexity Analysis:
// Time Complexity : The time complexity is O(N), where N is the number of nodes in the Binary Tree. This is because each node of the Binary Tree is visited once.

// Space Complexity: O(N), where N is the number of nodes in the Binary Tree. The inorder hashmap used to store the inorder array for fast lookup takes up space proportional to the input nodes. Additionally, an auxiliary stack space of approximately O(H) is used, where H is the height of the Binary Tree.