// Diameter of Binary Tree
// 100
// Easy
// Companies
// Hint
// IFQ
// Given the root of a binary tree, return the length of the diameter of the tree.



// The diameter of a binary tree is the length of the longest path between any two nodes in the tree. It may or may not pass through the root.


// Examples:
// Input : root = [1, 2, 3, 4, 5]

// Output : 3

// Explanation : The path length between node 4 and 3 is of length 3.

// There are other ways to reach the solution.

https://static.takeuforward.org/content/ProblemSetter-PtG_ttvW



// Input : root = [1, 2, 3, null, 4, null, 5]

// Output : 4

// Explanation : The path length between node 4 and 5 is of length 4.

https://static.takeuforward.org/content/ProblemSetter-klKGu6hl



// Input : root = [5, 1, 2, 8, 3, null, 5, null, 4]

// Output:
// 2
// 5
// 4
// 7

// Submit
// Constraints:
// 1 <= Number of Nodes 104
// -100 <= Node.val <= 100

// Similar Problems

// Hint 1
// A naive approach computes the height separately for each node and calculates the possible diameter at each step, leading to an O(n²) time complexity (height computation is O(n) at each of the O(n) nodes).

// Hint 2
// An optimized approach computes height while finding the diameter, reducing the time complexity to O(n). This is done by modifying the recursive function to return both the height of the subtree and current max diameter at each step



//Brute

https://static.takeuforward.org/premium/Binary%20Trees/Medium%20Problems/Diameter%20of%20Binary%20Tree/Image_1-DiU23yzP

class TreeNode {
    constructor(val) {
        this.data = val;
        this.left = null;
        this.right = null;
    }
}

class Solution {
    // Function to compute the height of a subtree
    height(node) {
        if (node === null) return 0;
        return 1 + Math.max(this.height(node.left), this.height(node.right));
    }

    // Function to find the diameter of a binary tree (Brute Force)
    diameterOfBinaryTree(root) {
        if (root === null) return 0;

        // Get the height of left and right subtrees
        let leftHeight = this.height(root.left);
        let rightHeight = this.height(root.right);

        // Calculate diameter through the current node
        let currentDiameter = leftHeight + rightHeight;

        // Recursively calculate the diameter of left and right subtrees
        let leftDiameter = this.diameterOfBinaryTree(root.left);
        let rightDiameter = this.diameterOfBinaryTree(root.right);

        // Return the maximum of the three values
        return Math.max(currentDiameter, Math.max(leftDiameter, rightDiameter));
    }
}

// Creating a test tree
let root = new TreeNode(1);
root.left = new TreeNode(2);
root.right = new TreeNode(3);
root.left.left = new TreeNode(4);
root.left.right = new TreeNode(5);

let sol = new Solution();
console.log("Diameter of the binary tree is:", sol.diameterOfBinaryTree(root));



// Complexity Analysis
// Time Complexity: O(N2) In this approach, for each node, we calculate the height of its left and right subtrees, which takes O(N) time. Since this calculation is done for each of the N nodes in the tree, the total time complexity is O(N * N) = O(N2)

// Space Complexity: O(H) The space complexity is determined by the maximum depth of the recursion stack, which corresponds to the height of the tree, H. Thus, the space complexity is O(H).


//Optimall

https://static.takeuforward.org/premium/Binary%20Trees/Medium%20Problems/Diameter%20of%20Binary%20Tree/-1iJr9Wmj



// Definition for a binary tree node.
  class TreeNode {
       constructor(val = 0, left = null, right = null){
           this.data = val;
           this.left = null;
           this.right = null;
       }
  }
 

class Solution {
    // Function to find the diameter of a binary tree
    diameterOfBinaryTree(root) {
        // Initialize the variable to store the diameter of the tree
        let diameter = [0];

        // Call the height function to traverse the tree and calculate diameter
        this.height(root, diameter);

        // Return the calculated diameter
        return diameter[0];
    }

    // Function to calculate the height of the tree and update the diameter
    height(node, diameter) {
        // Base case: If the node is null, return 0 indicating an empty tree height
        if (!node) {
            return 0;
        }

        // Recursively calculate the height of left and right subtrees
        let lh = this.height(node.left, diameter);
        let rh = this.height(node.right, diameter);

        // Update the diameter with the maximum of current diameter 
        diameter[0] = Math.max(diameter[0], lh + rh);

        // Return the height of the current node's subtree
        return 1 + Math.max(lh, rh);
    }
}

// Example usage: Create a tree and find its diameter
let root = new TreeNode(1);
root.left = new TreeNode(2);
root.right = new TreeNode(3);
root.left.left = new TreeNode(4);
root.left.right = new TreeNode(5);

let solution = new Solution();
let result = solution.diameterOfBinaryTree(root);
console.log("Diameter of the binary tree is: " + result);



// Complexity Analysis
// Time Complexity: O(N) In the optimized approach, each node is visited once, and its height is calculated during the postorder traversal.

// Space Complexity: O(H) The space complexity is determined by the maximum depth of the recursion stack, which corresponds to the height of the tree, H.