// Count total nodes in a complete BT
// 100
// Easy
// Companies
// Hint
// IFQ
// Return the number of nodes in a binary tree given its root.



// Every level in a complete binary tree possibly with the exception of the final one is fully filled, and every node in the final level is as far to the left as it can be. At the last level h, it can have 1 to 2h nodes inclusive.


// Examples:
// Input : root = [1, 2, 3, 4, 5, 6]

// Output : 6

// Explanation :
https://static.takeuforward.org/content/ProblemSetter-Zq2Kfwqb


// Input : root = [1, 2, 3, 4, 5, 6, 7, 8, 9]

// Output : 9

// Explanation :
https://static.takeuforward.org/content/ProblemSetter-AyXYnQ-P


// Input : [1, 2, 3]

// Output:
// 1
// 2
// 3
// 4

// Submit
// Constraints:
// 1 <= Number of Node <= 5*104
// -105 <= Node.val <= 105
// The tree is guaranteed to be complete.

// Hint 1
// Perform a DFS (recursive) or BFS (iterative) traversal. Maintain a counter that increments for each node encountered. Base Case: If the root is null, return 0.

// Hint 2
// If a tree is complete, its height can be determined by following the leftmost path. A complete binary tree has at most 2^h - 1 nodes. The last level may not be completely full, meaning we need to count nodes in the last level.




//Brute
https://static.takeuforward.org/premium/Binary%20Trees/FAQs/Count%20total%20nodes%20in%20a%20complete%20BT/-av8-PEtU
https://static.takeuforward.org/premium/Binary%20Trees/FAQs/Count%20total%20nodes%20in%20a%20complete%20BT/-gKGu6c5q




// Definition for a binary tree node.

class TreeNode {
    constructor(val = 0, left = null, right = null) {
        this.data = val;
        this.left = left;
        this.right = right;
    }
}

class Solution {
    // Function to perform inorder
    // traversal and count nodes
    inorder(root, count) {
        // Base case: If the current
        // node is NULL, return
        if (root === null) {
            return;
        }

        // Increment count
        // for the current node
        count.count++;

        // Recursively call inorder
        // on the left subtree
        this.inorder(root.left, count);

        // Recursively call inorder
        // on the right subtree
        this.inorder(root.right, count);
    }

    // Function to count nodes in the binary tree
    countNodes(root) {
        // Base case: If the root is NULL,
        // the tree is empty, return 0
        if (root === null) {
            return 0;
        }

        // Initialize count variable to
        // store the number of nodes
        let count = { count: 0 };

        // Call the inorder traversal
        // function to count nodes
        this.inorder(root, count);

        // Return the final count of
        // nodes in the binary tree
        return count.count;
    }
}

// Main function
const main = () => {
    // Create the binary tree
    let root = new TreeNode(1);
    root.left = new TreeNode(2);
    root.right = new TreeNode(3);
    root.left.left = new TreeNode(4);
    root.left.right = new TreeNode(5);
    root.right.left = new TreeNode(6);

    let sol = new Solution();

    // Call the countNodes function
    let totalNodes = sol.countNodes(root);

    // Print the result
    console.log(`Total number of nodes in the Complete Binary Tree: ${totalNodes}`);
}

// Call the main function
main();

// Complexity Analysis
// Time Complexity:O(N) where N is the number of nodes in the binary tree. Each node is visited exactly once, ensuring a linear time complexity.

// Space Complexity:O(N) where N is the number of nodes in the binary tree. The recursive stack may use space proportional to the number of nodes, especially in a skewed tree. For a balanced tree, the space complexity is roughly O(log N) as the maximum stack depth corresponds to the tree's height.






//Optimall
https://static.takeuforward.org/premium/Binary%20Trees/FAQs/Count%20total%20nodes%20in%20a%20complete%20BT/-LfNopF0G
https://static.takeuforward.org/premium/Binary%20Trees/FAQs/Count%20total%20nodes%20in%20a%20complete%20BT/-CstLWRnK




// Definition for a binary tree node.

class TreeNode {
    constructor(val = 0, left = null, right = null) {
        this.data = val;
        this.left = left;
        this.right = right;
    }
}

class Solution {
    // Function to count nodes
    // in a binary tree
    countNodes(root) {
        // Base case: If the root
        // is NULL, there are no nodes
        if (root === null) {
            return 0;
        }
        
        // Find the left height and
        // right height of the tree
        const lh = this.findHeightLeft(root);
        const rh = this.findHeightRight(root);
        
        // Check if the last level
        // is completely filled
        if (lh === rh) {
            // If so, use the formula for
            // total nodes in a perfect
            // binary tree i.e. 2^h - 1
            return (1 << lh) - 1;
        }
        
        // If the last level is not completely
        // filled, recursively count nodes in
        // left and right subtrees
        return 1 + this.countNodes(root.left) + this.countNodes(root.right);
    }
    
    // Function to find the left height of a tree
    findHeightLeft(node) {
        let height = 0;
        // Traverse left child until
        // reaching the leftmost leaf
        while (node !== null) {
            height++;
            node = node.left;
        }
        return height;
    }
    
    // Function to find the right height of a tree
    findHeightRight(node) {
        let height = 0;
        // Traverse right child until
        // reaching the rightmost leaf
        while (node !== null) {
            height++;
            node = node.right;
        }
        return height;
    }
}

// Main function
const main = () => {
    // Create the binary tree
    let root = new TreeNode(1);
    root.left = new TreeNode(2);
    root.right = new TreeNode(3);
    root.left.left = new TreeNode(4);
    root.left.right = new TreeNode(5);
    root.right.left = new TreeNode(6);

    let sol = new Solution();

    // Call the countNodes function
    let totalNodes = sol.countNodes(root);

    // Print the result
    console.log(`Total number of nodes in the Complete Binary Tree: ${totalNodes}`);
}

// Call the main function
main();






// Complexity Analysis
// Time Complexity: O(log N * log N) where N is the number of nodes in the binary tree. Calculating leftHeight and rightHeight each takes O(log N) time. In the worst-case scenario, the recursive calls occur at most log N times, leading to a total time complexity of O(log N * log N).

// Space Complexity:O(log N) where N is the number of nodes in the binary tree. The maximum depth of the recursion stack is equal to the tree's height, which is log N for a complete binary tree.