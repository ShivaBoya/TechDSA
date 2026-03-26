// Two sum in BST
// 100
// Hard
// Companies
// Hint
// IFQ
// Given the root of a binary search tree and an integer k.Return true if there exist two elements in the BST such that their sum is equal to k otherwise false.


// Examples:
// Input : root = [5, 3, 6, 2, 4, null, 7] , k = 9

// Output : true

// Explanation : The BST contains multiple pair of nodes that sum up to k.

// 3 + 6 => 9.

// 5 + 4 => 9.

// 2 + 7 => 9.

// Input : root = [5, 3, 6, 2, 4, null, 7] , k = 14

// Output : false

// Explanation : There is no pair in given BST that sum up to k.

// Input : root = [5, 3, 6, 2, 4, null, 7] , k = 12

// Output:
// true
// false

// Submit
// Constraints:
// 1 <= Number of Nodes <= 104
// -104 <= Node.val <= 104
// -105 <= k <= 105

// Similar Problems

// Hint 1
// "Perform inorder traversal and store elements in a hash set. For each node x, check if k - x exists in the hash set. If found, return True, otherwise continue."

// Hint 2
// "Use BST Iterator (next()) for inorder traversal (ascending order). Use Reverse BST Iterator (prev()) for reverse inorder (descending order). Compare smallest + largest using two iterators."
https://static.takeuforward.org/premium/Binary%20Search%20Trees/FAQs/Two%20sum%20in%20BST/TwoSumBST1.drawio.png-m0bxyTsG
https://static.takeuforward.org/premium/Binary%20Search%20Trees/FAQs/Two%20sum%20in%20BST/TwoSumBST2.drawio.png-uCqjmmC9
https://static.takeuforward.org/premium/Binary%20Search%20Trees/FAQs/Two%20sum%20in%20BST/TwoSumBST3.drawio.png-jOoz_4Lf
https://static.takeuforward.org/premium/Binary%20Search%20Trees/FAQs/Two%20sum%20in%20BST/TwoSumBST4.drawio.png-czqifS-0


class TreeNode {
    constructor(val = 0, left = null, right = null) {
        this.data = val;   
        this.left = left;
        this.right = right; 
    }
}

class Solution {

    twoSumBST(root, k) {
        // Edge case: if the tree is empty
        if (root === null) return false;

        // Helper function to perform inorder traversal and get sorted elements
        const inorderTraversal = (node) => {
            let elements = [];
            const inorderHelper = (node) => {
                if (node === null) return;
                inorderHelper(node.left);
                elements.push(node.data); 
                inorderHelper(node.right);
            };
            inorderHelper(node);
            return elements;
        };

        // Get sorted list of elements from BST
        const sortedElements = inorderTraversal(root);

        // Edge case: if there are fewer than 2 nodes
        if (sortedElements.length < 2) return false;

        // Initialize two pointers
        let left = 0, right = sortedElements.length - 1;

        // Use two pointers to find if there is a pair with sum k
        while (left < right) {
            const currentSum = sortedElements[left] + sortedElements[right];
            if (currentSum === k) {
                return true; 
            } else if (currentSum < k) {
                left++; 
            } else {
                right--; 
            }
        }

        return false; 
    }
}

// Example usage
const root = new TreeNode(5); // Create the root node with value 5
root.left = new TreeNode(3); // Left child of root with value 3
root.right = new TreeNode(6); // Right child of root with value 6
root.left.left = new TreeNode(2); // Left child of node 3 with value 2
root.left.right = new TreeNode(4); // Right child of node 3 with value 4
root.right.right = new TreeNode(7); // Right child of node 6 with value 7

const k = 9; // Target sum
const solution = new Solution();
const result = solution.twoSumBST(root, k);
console.log(result);  // Output: true




// Complexity Analysis
// Time Complexity: O(N), The time complexity is linear because we are traversing the entire binary search tree once to get the sorted elements, and then we are using two pointers to find the pair that sums to k, which also takes linear time.

// Space Complexity: O(N), The space complexity is linear because we are storing the sorted elements in an array, which takes linear space.
