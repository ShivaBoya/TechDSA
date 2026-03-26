// Insert a given node in BST
// 100
// Medium
// Companies
// Hint
// IFQ
// Given the root node of a binary search tree (BST) and a value val to insert into the tree. Return the root node of the BST after the insertion.



// It is guaranteed that the new value does not exist in the original BST. Note that the compiler output shows true if the node is added correctly, else false.


// Examples:
// Input : root = [4, 2, 7, 1, 3] , val = 5

// Output : [4, 2, 7, 1, 3, 5]

// Explanation : Below is image where the node 5 is inserted


https://static.takeuforward.org/content/ProblemSetter-E1RInkjk


// There is another way to insert the given val as shown below.


https://static.takeuforward.org/content/ProblemSetter-d5Zymok1


// Input : root = [40, 20, 60, 10, 30, 50, 70] , val = 25

// Output : [40, 20, 60, 10, 25, 50, 70, null, null, null, 30]

// Explanation : Below is image where the node 25 is inserted





// Input : root = [4, 2, 7, 1, null, 6] , val = 3

// Output:
// [4, 2, 7, 1, 3, 6]
// [4, 2, 7, 1, 6, 3]
// [4, 2, 1, 7, 3, 6]
// [4, 2, 1, 7, 6, 3]

// Submit
// Constraints:
// 1 <= Number of nodes <= 104
// -108 <= Node.val <= 108
// All values in tree are unique.
// -108 <= val <= 108
// It is guaranteed that the val does not exists in original BST.

// Hint 1
// If root == null, create a new node with val and return it. If val < root.val, insert val into the left subtree (root.left). If val > root.val, insert val into the right subtree (root.right). Return the root node after insertion.

// Hint 2
// Start from the root and traverse the tree. If val < current.val, move left. If val > current.val, move right. When an empty spot (null) is found, create a new node and attach it. Return the original root.

https://static.takeuforward.org/premium/Binary%20Search%20Trees/Medium/Insert%20a%20given%20node%20in%20BST/insert-node-in-bst1.drawio.png-yr185A_I
https://static.takeuforward.org/premium/Binary%20Search%20Trees/Medium/Insert%20a%20given%20node%20in%20BST/Image_Fix-1hMf4owL
https://static.takeuforward.org/premium/Binary%20Search%20Trees/Medium/Insert%20a%20given%20node%20in%20BST/insert-node-in-bst3.drawio.png-PwvLOdGC
https://static.takeuforward.org/premium/Binary%20Search%20Trees/Medium/Insert%20a%20given%20node%20in%20BST/insert-node-in-bst4.drawio.png-0JIsEJh1
https://static.takeuforward.org/premium/Binary%20Search%20Trees/Medium/Insert%20a%20given%20node%20in%20BST/insert-node-in-bst5.drawio.png-3rOwanA4
https://static.takeuforward.org/premium/Binary%20Search%20Trees/Medium/Insert%20a%20given%20node%20in%20BST/insert-node-in-bst6.drawio.png-Qhn6taWM
https://static.takeuforward.org/premium/Binary%20Search%20Trees/Medium/Insert%20a%20given%20node%20in%20BST/insert-node-in-bst7.drawio.png-R5T7oJs2



/**
 * Definition for a binary tree node.
 * class TreeNode {
 *      constructor(val = 0, left = null, right = null){
 *          this.data = val;
 *          this.left = left;
 *          this.right = right;
 *      }
 * }
 **/

class Solution {
    // Recursive function to insert a value into the BST
    solve(node, val) {
        // If the current node is null, create a new TreeNode with the given value
        if (node === null) {
            return new TreeNode(val);
        }

        // Traverse the tree to find the correct insertion point
        if (val < node.data) {
            // Move to the left subtree
            node.left = this.solve(node.left, val);
        } else if (val > node.data) {
            // Move to the right subtree
            node.right = this.solve(node.right, val);
        }

        // Return the (potentially modified) node
        return node;
    }

    // Wrapper function to start the insertion process
    insertIntoBST(root, val) {
        return this.solve(root, val);
    }

    // Helper function to print the tree in-order
    printInOrder(root) {
        if (root === null) return;
        this.printInOrder(root.left);
        console.log(root.data);
        this.printInOrder(root.right);
    }
}

// Main function for testing
function main() {
    const solution = new Solution();
    
    // Create a sample BST: [4, 2, 7, 1, 3]
    const root = new TreeNode(4);
    root.left = new TreeNode(2);
    root.right = new TreeNode(7);
    root.left.left = new TreeNode(1);
    root.left.right = new TreeNode(3);
    
    const val = 5;
    // Insert the value into the BST
    const newRoot = solution.insertIntoBST(root, val);
    
    // Print the BST in-order to verify the insertion
    solution.printInOrder(newRoot); // Output should be: 1 2 3 4 5 7
}

// Run the main function
main();





// Complexity Analysis
// Time Complexity: O(H), where H is the height of the tree, which in the worst case can be N (for a skewed tree), but for a balanced BST, it will be log(N).
// Space Complexity: O(1) Only a constant amount of space is used to store the current node and the new node, regardless of the size of the input tree.