// Kth Smallest and Largest element in BST
// 100
// Medium
// Companies
// Hint
// IFQ
// Given the root node of a binary search tree (BST) and an integer k.

// Return the kth smallest and largest value (1-indexed) of all values of the nodes in the tree.



// Return the 1st integer as kth smallest and 2nd integer as kth largest in the returned array.


// Examples:
// Input : root = [3,1,4,null,2] , k = 1

// Output : [1, 4]

// Explanation : The 1st smallest value in given BST is 1.

// The 1st largest value in given BST is 4.

// Input : root = [5, 3, 6, 2, null, null, null, 1] , k = 3

// Output : [3, 3]

// Explanation : The 3rd smallest value in given BST is 3.

// The 3rd largest value in given BST is 3.

// Input : root = [3,1,4,null,2] , k = 2

// Output:
// [1, 2]
// [2, 3]
// [3, 4]
// [1, 3]

// Submit
// Constraints:
// The number of nodes in the tree is n.
// 1 <= k <= n <= 104
// 0 <= Node.val <= 105

// Similar Problems

// Hint 1
// Perform an inorder traversal while maintaining a counter. Stop when the k-th smallest element is found. Similarly, for k-th largest, perform a reverse inorder traversal.

// Hint 2
// Perform a full inorder traversal and store values in an array. The k-th smallest is at index k-1, and the k-th largest is at index n-k.

https://static.takeuforward.org/premium/Binary%20Search%20Trees/Medium/Kth%20Smallest%20and%20Largest%20element%20in%20BST/KthSmallest&largestBrute1.drawio.png-sAe09ubv
https://static.takeuforward.org/premium/Binary%20Search%20Trees/Medium/Kth%20Smallest%20and%20Largest%20element%20in%20BST/kthSmallestandLargest2.drawio.png-tQ1dY3BG


// Definition for a binary tree node.
 class TreeNode {
      constructor(val = 0, left = null, right = null) {
          this.data = val;
          this.left = left;
          this.right = right;
  }
 }

class Solution {
    // Helper function to perform an in-order traversal of the BST
    inorderTraversal(node, values) {
        if (node) {
            this.inorderTraversal(node.left, values);
            values.push(node.data);
            this.inorderTraversal(node.right, values);
        }
    }

    kLargesSmall(root, k) {
        // Array to store the node values
        let values = [];
        // Perform in-order traversal and collect values
        this.inorderTraversal(root, values);
        
        // Find the kth smallest and kth largest values
        let kth_smallest = values[k - 1];
        let kth_largest = values[values.length - k];
        
        return [kth_smallest, kth_largest];
    }
}

// Main method to demonstrate the function
function main() {
    // Constructing the tree: [3, 1, 4, null, 2]
    let root = new TreeNode(3);
    root.left = new TreeNode(1);
    root.left.right = new TreeNode(2);
    root.right = new TreeNode(4);
    
    let solution = new Solution();
    let k = 1;
    let result = solution.kLargesSmall(root, k);
    
    console.log(result); // Output: [1, 4]
}

main();





// Complexity Analysis
// Time Complexity: O(N), where N is the number of nodes in the BST
// Because the code performs an in-order traversal of the BST, which requires O(N) time.

// Space Complexity: O(N), since the code stores all the node values in a list.