// Construct a BST from a preorder traversal
// 100
// Medium
// Companies
// Hint
// IFQ
// Given an array of integers preorder, which represents the preorder traversal of a BST (i.e., binary search tree), construct the tree and return its root.



// It is guaranteed that it is always possible to find a binary search tree with the given requirements for the given test cases. Note. As there can be many possible correct answers, the compiler outputs true if the solution is correct, else false.


// Examples:
// Input : preorder = [8, 5, 1, 7, 10, 12]

// Output : [8, 5, 10, 1, 7, null, 12]

// Explanation : Below is the BST image
https://static.takeuforward.org/content/ProblemSetter-R4qDfEe_


// Input : preorder = [1, 3]

// Output : [1, null, 3]

// Explanation : Below is the BST image
https://static.takeuforward.org/content/ProblemSetter-VKY7IQpU


// Input : preorder = [5, 3, 2, 4, 6, 7]

// Output:
// [5, 3, 6, 4, 2, null, 7]
// [5, 6, 3, 2, 4, null, 7]
// [5, 3, 6, 2, 4, null, 7]
// [5, 6, 3, 4, 2, null, 7]

// Submit
// Constraints:
// 1 <= preorder.length <= 100
// 1 <= preorder[i] <= 1000
// All the values of preorder are unique.

// Hint 1
// "Construct the root using preorder[0]. Recursively divide preorder into left and right subtrees: Elements smaller than root form the left subtree. Elements greater than root form the right subtree. Build the left and right subtrees recursively."

// Hint 2
// "Use a monotonic decreasing stack to keep track of parent nodes. Iterate over preorder, and for each value: If it’s smaller than the top of the stack, it’s the left child. If it’s greater, pop elements until finding its parent, then make it the right


https://static.takeuforward.org/premium/Binary%20Search%20Trees/Medium/Construct%20a%20BST%20from%20a%20preorder%20traversal/ConstructBSTBrute.drawio.png-loJi-4oN
https://static.takeuforward.org/premium/Binary%20Search%20Trees/Medium/Construct%20a%20BST%20from%20a%20preorder%20traversal/ConstructBST2.drawio.png-pweZj6Yw
https://static.takeuforward.org/premium/Binary%20Search%20Trees/Medium/Construct%20a%20BST%20from%20a%20preorder%20traversal/constructBSTBrute3.drawio.png-aqoTvrhV
https://static.takeuforward.org/premium/Binary%20Search%20Trees/Medium/Construct%20a%20BST%20from%20a%20preorder%20traversal/constructBSTBrute4.drawio.png-Ys0hB3js
https://static.takeuforward.org/premium/Binary%20Search%20Trees/Medium/Construct%20a%20BST%20from%20a%20preorder%20traversal/constructBSTBrute5.drawio.png-s-JrPuOU
https://static.takeuforward.org/premium/Binary%20Search%20Trees/Medium/Construct%20a%20BST%20from%20a%20preorder%20traversal/constructBSTBrute.6drawio.png-V1d3Cwze
https://static.takeuforward.org/premium/Binary%20Search%20Trees/Medium/Construct%20a%20BST%20from%20a%20preorder%20traversal/constructBSTBrute7.drawio.png-oLefw06F
https://static.takeuforward.org/premium/Binary%20Search%20Trees/Medium/Construct%20a%20BST%20from%20a%20preorder%20traversal/constructBSTBrute8.drawio.png-id4c2hqc




// Definition for a binary tree node.

class TreeNode {
    constructor(val = 0, left = null, right = null) {
        this.data = val;
        this.left = left;
        this.right = right;
    }
}

class Solution {
    bstFromPreorder(preorder) {
        // Check if the preorder list is empty
        if (!preorder.length) return null;

        // The first element is the root
        let root = new TreeNode(preorder[0]);
        let stack = [root];

        // Iterate through the rest of the elements
        for (let i = 1; i < preorder.length; i++) {
            let node = stack[stack.length - 1];
            let child = new TreeNode(preorder[i]);

            // Adjust the stack and place the node in the right position
            while (stack.length && stack[stack.length - 1].data < preorder[i]) {
                node = stack.pop();
            }

            // Insert node as left or right child
            if (node.data < preorder[i]) {
                node.right = child;
            } else {
                node.left = child;
            }

            // Push the child node to the stack
            stack.push(child);
        }

        return root;
    }
}

// Function to print the tree in-order for testing
function inorderTraversal(root) {
    if (root !== null) {
        inorderTraversal(root.left);
        console.log(root.data);
        inorderTraversal(root.right);
    }
}

// Main method for testing
let solution = new Solution();
let preorder = [8, 5, 1, 7, 10, 12];

let root = solution.bstFromPreorder(preorder);

// Print the constructed BST
inorderTraversal(root);




// Complexity Analysis
// Time Complexity: O(N) as each element is processed once.

// Space Complexity: O(N) due to the stack storing nodes.
