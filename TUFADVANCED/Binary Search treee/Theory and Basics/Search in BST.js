// Search in BST
// 100
// Easy
// Companies
// Hint
// IFQ
// Given the root of a binary search tree (BST) and an integer val.

// Find the node in the BST that the node's value equals val and return the subtree rooted with that node. If such a node does not exist, return null.


// Examples:
// Input : root = [4, 2, 7, 1, 3] , val = 2

// Output : [2, 1, 3]

// Explanation :
https://static.takeuforward.org/content/ProblemSetter-i94avCYR


// Input : root = [4, 2, 7, 1, 3] , val = 5

// Output : []

// Explanation :
https://static.takeuforward.org/content/ProblemSetter-wWcREyG-


// Input : root = [10, 2, 12, 1, 4, null, null, null, null, 3] , val = 2

// Output:
// [2, 4, null, 1, null, 3]
// [2, 4, null, 3, null, 1]
// [2, 1, 4, null, null, 3]
// [1, 2, 4, null, null, 3]

// Submit
// Constraints:
// 1 <= Number of Nodes <= 5000
// 1 <= Node.val <= 107
// 1 <= val <= 107
// All nodes values in BST are unique.

// Hint 1
// If val == root.val, return the subtree rooted at this node. If val < root.val, recursively search in the left subtree. If val > root.val, recursively search in the right subtree.

// Hint 2
// If val matches the current node, return it. If val < root.val, move to the left subtree. If val > root.val, move to the right subtree. If null is reached, return null (value not found).

https://static.takeuforward.org/premium/Binary%20Search%20Trees/Theory%20and%20Basics/Search%20in%20BST/search1.drawio.png-l-40-TH0
https://static.takeuforward.org/premium/Binary%20Search%20Trees/Theory%20and%20Basics/Search%20in%20BST/search2.drawio.png-daCgAjJQ
https://static.takeuforward.org/premium/Binary%20Search%20Trees/Theory%20and%20Basics/Search%20in%20BST/search3.drawio.png-5mShGjCd
https://static.takeuforward.org/premium/Binary%20Search%20Trees/Theory%20and%20Basics/Search%20in%20BST/search4.drawio.png-x3msZpmj



// Definition for a binary tree node.
class TreeNode {
      constructor(val = 0, left = null, right = null) {
          this.data = val;
          this.left = left;
          this.right = right;
      }
 }
 
class Solution {
    searchBST(root, val) {
        // Traverse the tree until we find the node 
       // with the given value or reach the end
        while (root !== null && root.data !== val) {
            // Move to the left or right child 
           // depending on the value comparison
            root = (root.data > val) ? root.left : root.right;
        }
       // Return the found node or null if not found
        return root; 
    }
}

// Example usage
function main() {
    // Creating a simple BST for demonstration
    let root = new TreeNode(4);
    root.left = new TreeNode(2);
    root.right = new TreeNode(7);
    root.left.left = new TreeNode(1);
    root.left.right = new TreeNode(3);

    let sol = new Solution();
    let result = sol.searchBST(root, 2);
    if (result) {
        console.log("Node found with value: " + result.data);
    } else {
        console.log("Node not found");
    }
}

main();





// Complexity Analysis
// Time Complexity: O(log2(N)) : The time complexity is O(log2(N)) in a balanced BST since the search space is halved at each step. However, in the worst case (skewed tree), it can be O(N).

// Space Complexity: O(1): The space complexity is O(1) as the search is performed iteratively without using additional space.