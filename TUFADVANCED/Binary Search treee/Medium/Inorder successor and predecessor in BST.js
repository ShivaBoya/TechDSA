// Inorder successor and predecessor in BST
// 100
// Medium
// Companies
// Hint
// IFQ
// Given the root node of a binary search tree (BST) and an integer key. Return the Inorder predecessor and successor of the given key from the provided BST.



// If predecessor or successor is missing then return -1.


// Examples:
// Input : root = [5, 2, 10, 1, 4, 7, 12] , key = 10

// Output : [7, 12]

// Explanation :
https://static.takeuforward.org/content/ProblemSetter-8D_p20dq


// Input : root = [5, 2, 10, 1, 4, 7, 12] , key = 12

// Output : [10, -1]

// Explanation :
https://static.takeuforward.org/content/ProblemSetter-copgO0cS


// Input : root = [5, 2, 10, 1, 4, 7, 12] , key = 1

// Output:
// [-1, 2]
// [1, 2]
// [4, 7]
// [2, -1]

// Submit
// Constraints:
// 1 <= Number of Nodes <= 104
// 1 <= Node.val <= 105
// All the values Node.val are unique.

// Hint 1
// "If key exists in the BST and has a left subtree, the predecessor is the rightmost (max) node in its left subtree. Otherwise, traverse the BST: If root.val < key, update predecessor = root.val and move right. Otherwise, move left."

// Hint 2
// "If key exists and has a right subtree, the successor is the leftmost (min) node in its right subtree. Otherwise, traverse the BST: If root.val > key, update successor = root.val and move left. Otherwise, move right."

https://static.takeuforward.org/premium/Binary%20Search%20Trees/Medium/Inorder%20successor%20and%20predecessor%20in%20BST/InorderPred&Succ1.drawio.png-UvN_WTUp
https://static.takeuforward.org/premium/Binary%20Search%20Trees/Medium/Inorder%20successor%20and%20predecessor%20in%20BST/InorderPred&Succ2.drawio.png-JEnsDM7q
https://static.takeuforward.org/premium/Binary%20Search%20Trees/Medium/Inorder%20successor%20and%20predecessor%20in%20BST/InorderPred&Succ3.drawio.png-wnBFmnBm
https://static.takeuforward.org/premium/Binary%20Search%20Trees/Medium/Inorder%20successor%20and%20predecessor%20in%20BST/InorderPred&Succ4.drawio.png-gJ82Rdvj
https://static.takeuforward.org/premium/Binary%20Search%20Trees/Medium/Inorder%20successor%20and%20predecessor%20in%20BST/InorderPred&Succ5.drawio.png-6FkM2cvj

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
    succPredBST(root, key) {
        // Helper function to perform in-order traversal and collect node values
        const inorderTraversal = (node, sortedList) => {
            if (node === null) return;
            // Traverse the left subtree
            inorderTraversal(node.left, sortedList);
            // Add the node's value to the sortedList
            sortedList.push(node.data);
            // Traverse the right subtree
            inorderTraversal(node.right, sortedList);
        };
        
        let sortedList = [];
        // Perform in-order traversal to get the sorted list of node values
        inorderTraversal(root, sortedList);
        
        // Initialize predecessor and successor
        let predecessor = -1;
        let successor = -1;
        
        // Find the predecessor and successor in the sorted list
        for (let i = 0; i < sortedList.length; i++) {
            if (sortedList[i] < key) {
                // Update predecessor if the current value is less than the key
                predecessor = sortedList[i];
            } else if (sortedList[i] > key) {
                // Update successor if the current value is greater than the key
                successor = sortedList[i];
                break;  // No need to continue once successor is found
            }
        }
        
        return [predecessor, successor];
    }
}

// Example usage
const root = new TreeNode(5);
root.left = new TreeNode(2);
root.right = new TreeNode(10);
root.left.left = new TreeNode(1);
root.left.right = new TreeNode(4);
root.right.left = new TreeNode(7);
root.right.right = new TreeNode(12);

const sol = new Solution();
console.log(sol.succPredBST(root, 10));  // Output: [7, 12]







// Complexity Analysis
// Time Complexity : O(N), where N is the number of nodes in the binary search tree. The inorder traversal visits each node once, and the subsequent for loop also iterates over the nodes.

// Space Complexity : O(N), where N is the number of nodes in the binary search tree. The sortedList array stores all the node values, resulting in a linear space complexity.