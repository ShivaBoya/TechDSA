// Delete a node in BST
// 100
// Medium
// Companies
// Hint
// IFQ
// Given the root node of a binary search tree (BST) and a value key. Return the root node of the BST after the deletion of the node with the given key value.



// Note: As there can be many correct answers, the compiler returns true if the answer is correct, otherwise false.


// Examples:
// Input : root = [5, 3, 6, 2, 4, null, 7] , key = 3

// Output : [5, 4, 6, 2, null, null, 7]

// Explanation : Below is image of the original BST


https://static.takeuforward.org/content/ProblemSetter-PcCLLBxP




// Below is image where the node 3 is deleted


https://static.takeuforward.org/content/ProblemSetter-kSeVvzcS


// Input : root = [5, 3, 6, 2, 4, null, 7] , key = 0

// Output : [5, 3, 6, 2, 4, null, 7]

// Explanation : The tree does not have node with value 0.

// Input : root = [5, 3, 6, 2, 4, null, 7] , key = 5

// Output:
// [6, 3, 7, 2, 4]
// [4, 3, 6, 2, null, null, 7]
// [3, 2, 6, null, null, 4, 7]
// All of the above

// Submit
// Constraints:
// 1 <= Number of nodes <= 104
// -108 <= Node.val <= 108
// All values in tree are unique.
// -108 <= key <= 108

// Hint 1
// Search for the key in the BST. Once found, If it has no children, remove it (return None). If it has one child, replace it with its child. If it has two children, replace it with the smallest node in the right subtree (inorder successor) or the largest node in the left subtree (inorder predecessor).

// Hint 2
// "Use an iterative approach to locate the node. Use the same deletion logic as the recursive method but with a loop."
https://static.takeuforward.org/premium/Binary%20Search%20Trees/Medium/Delete%20a%20node%20in%20BST/Delete-a-node-in-bst1.drawio.png-Qyl9-7gt
https://static.takeuforward.org/premium/Binary%20Search%20Trees/Medium/Delete%20a%20node%20in%20BST/Delete-a-node-in-bst2.drawio.png-IWAWj0bF
https://static.takeuforward.org/premium/Binary%20Search%20Trees/Medium/Delete%20a%20node%20in%20BST/Delete-a-node-in-bst3.drawio.png-GvOdrzFc
https://static.takeuforward.org/premium/Binary%20Search%20Trees/Medium/Delete%20a%20node%20in%20BST/Delete-a-node-in-bst4.drawio.png-AKOWkVZ4
https://static.takeuforward.org/premium/Binary%20Search%20Trees/Medium/Delete%20a%20node%20in%20BST/Delete-a-node-in-bst5.drawio.png-_Trn-YJf
https://static.takeuforward.org/premium/Binary%20Search%20Trees/Medium/Delete%20a%20node%20in%20BST/Delete-a-node-in-bst6.drawio.png-bVYCBKFg
class TreeNode {
    constructor(x) {
        this.data = x;
        this.left = null;
        this.right = null;
    }
}

class Solution {
    // Helper function to connect subtrees after deleting a node
    connector(root) {
        // Case 1: If the node has no left child,
        // return the right subtree to bypass the node.
        if (!root.left) return root.right;
        
        // Case 2: If the node has no right child,
        // return the left subtree to bypass the node.
        else if (!root.right) return root.left;

        /* 
        Case 3: If the node has both left and right children:
        1. Save the left subtree in a temporary variable.
        2. Find the leftmost node in the right subtree.
        3. Attach the left subtree to the leftmost node in the right subtree.
        */
        let leftChild = root.left;
        let leftmostChildInRightSubtree = root.right;

        // Traverse to the leftmost node in the right subtree.
        while (leftmostChildInRightSubtree.left) {
            leftmostChildInRightSubtree = leftmostChildInRightSubtree.left;
        }

        // Attach the left subtree to the leftmost node in the right subtree.
        leftmostChildInRightSubtree.left = leftChild;

        // Return the right subtree as the new root of the modified tree.
        return root.right;
    }

    // Function to delete a node with a specific key from the binary search tree
    deleteNode(root, key) {
        // Base case: if the tree is empty, return null.
        if (root === null) return null;

        // If the node to be deleted is the root node,
        // use the connector function to replace the root.
        if (root.data === key) {
            return this.connector(root);
        }

        // Traverse the tree to find the node to be deleted.
        let node = root;
        while (node) {
            // If the key to be deleted is smaller than the current node's data,
            // move to the left subtree.
            if (node.data > key) {
                // If the left child is the node to be deleted,
                // update the left child with the connector function.
                if (node.left && node.left.data === key) {
                    node.left = this.connector(node.left);
                    break;
                } else {
                    node = node.left; 
                }
            }
            // If the key to be deleted is larger than the current node's data,
            // move to the right subtree.
            else {
                // If the right child is the node to be deleted,
                // update the right child with the connector function.
                if (node.right && node.right.data === key) {
                    node.right = this.connector(node.right);
                    break;
                } else {
                    node = node.right; 
                }
            }
        }

        // Return the modified tree with the node deleted.
        return root;
    }
}

// Example usage
function main() {
    // Create a sample binary search tree.
    let root = new TreeNode(5);
    root.left = new TreeNode(3);
    root.right = new TreeNode(8);
    root.left.left = new TreeNode(2);
    root.left.right = new TreeNode(4);

    let sol = new Solution();
    // Delete node with key 3 from the tree.
    root = sol.deleteNode(root, 3);

}

main();





// Complexity Analysis
// Time Complexity: O(H), explanation is that the time complexity is dependent on the height of the tree.

// Space Complexity: O(H), explanation is that the maximum depth of the recursion call stack is equal to the height of the tree