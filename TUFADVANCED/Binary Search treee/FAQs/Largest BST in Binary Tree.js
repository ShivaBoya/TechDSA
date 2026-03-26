// Largest BST in Binary Tree
// 100
// Hard
// Companies
// Hint
// IFQ
// Given a root of Binary Tree, where the nodes have integer values. Return the size of the largest subtree of the binary tree which is also a BST.



// A binary search tree (BST) is a binary tree data structure which has the following properties.

// The left subtree of a node contains only nodes with data less than the node’s data.
// The right subtree of a node contains only nodes with data greater than the node’s data.
// Both the left and right subtrees must also be binary search trees.

// Examples:
// Input : root = [2, 1, 3]

// Output : 3

// Explanation : The given complete binary tree is a BST consisting of 3 nodes.
https://static.takeuforward.org/content/ProblemSetter-WpfYhq7X


// Input : root = [10, null, 20, null, 30, null, 40, null, 50]

// Output : 5

// Explanation : If we consider the node 10 as root node then it forms the largest BST.
https://static.takeuforward.org/content/ProblemSetter-omJgroxU


// Input : root = [3, 1, 4, null, null, 2]

// Output:
// 1
// 2
// 3
// 4

// Submit
// Constraints:
// 1 <= Number of Nodes <= 104
// 1 <= Node.val <= 105

// Hint 1
// "For each node: Recursively check left and right subtrees. Determine min, max, size of the largest BST subtree found. If the node satisfies BST conditions, update the maximum BST size."

// Hint 2
// "Perform postorder traversal to check each subtree. Track min, max, size of the largest BST at each node. Return the largest BST size found. "



//Brute


https://static.takeuforward.org/premium/Binary%20Search%20Trees/FAQs/Largest%20BST%20in%20Binary%20Tree/1.png-TuNnEFoc
https://static.takeuforward.org/premium/Binary%20Search%20Trees/FAQs/Largest%20BST%20in%20Binary%20Tree/2.png-JTt7EgAp
https://static.takeuforward.org/premium/Binary%20Search%20Trees/FAQs/Largest%20BST%20in%20Binary%20Tree/3.png-9L4oBGbd
https://static.takeuforward.org/premium/Binary%20Search%20Trees/FAQs/Largest%20BST%20in%20Binary%20Tree/4.png-T4OijCYX
https://static.takeuforward.org/premium/Binary%20Search%20Trees/FAQs/Largest%20BST%20in%20Binary%20Tree/5.png-qRlkkG8u
https://static.takeuforward.org/premium/Binary%20Search%20Trees/FAQs/Largest%20BST%20in%20Binary%20Tree/6.png-IHXpcocu
https://static.takeuforward.org/premium/Binary%20Search%20Trees/FAQs/Largest%20BST%20in%20Binary%20Tree/7.png-E8v8suAl


https://static.takeuforward.org/premium/Binary%20Search%20Trees/FAQs/Largest%20BST%20in%20Binary%20Tree/1.png-oj2UWho_
https://static.takeuforward.org/premium/Binary%20Search%20Trees/FAQs/Largest%20BST%20in%20Binary%20Tree/2.png-xP3HKrWY
https://static.takeuforward.org/premium/Binary%20Search%20Trees/FAQs/Largest%20BST%20in%20Binary%20Tree/3.png-_af_i2XK
https://static.takeuforward.org/premium/Binary%20Search%20Trees/FAQs/Largest%20BST%20in%20Binary%20Tree/4.png-xJspo16O


/**
 * Definition for a binary tree node.
 */
class TreeNode {
    constructor(val = 0, left = null, right = null) {
        this.data = val;
        this.left = left;
        this.right = right;
    }
}

class Solution {
    // Helper function to validate BST and get the size of the subtree.
    isBSTAndSize(node, minValue, maxValue) {
        // Base case: if node is null, it is a valid BST of size 0.
        if (!node) {
            return { size: 0, isBST: true, min: Infinity, max: -Infinity };
        }

        // Recursively check the left and right subtrees.
        const left = this.isBSTAndSize(node.left, minValue, node.data);
        const right = this.isBSTAndSize(node.right, node.data, maxValue);

        // Check if the current node is a valid BST node.
        if (left.isBST && right.isBST && left.max < node.data && node.data < right.min) {
            // Current subtree is a valid BST, calculate its size.
            const size = left.size + right.size + 1;
            // Return size, isBST, min value, and max value for the current subtree.
            return { size: size, isBST: true, min: Math.min(node.data, left.min), max: Math.max(node.data, right.max) };
        } else {
            // Current subtree is not a valid BST, return the size of the largest valid BST found so far.
            return { size: Math.max(left.size, right.size), isBST: false, min: -Infinity, max: Infinity };
        }
    }

    largestBST(root) {
        // Initialize the function to call
        return this.isBSTAndSize(root, -Infinity, Infinity).size;
    }
}

// Main method to demonstrate usage
const main = () => {
    // Example binary tree
    const root = new TreeNode(2);
    root.left = new TreeNode(1);
    root.right = new TreeNode(3);

    const sol = new Solution();
    console.log(sol.largestBST(root));  // Output: 3

    // Additional test case
    const root2 = new TreeNode(10);
    root2.left = new TreeNode(5);
    root2.right = new TreeNode(15);
    root2.left.left = new TreeNode(1);
    root2.left.right = new TreeNode(8);
    root2.right.right = new TreeNode(7);

    console.log(sol.largestBST(root2));  // Output: 3 (The subtree 5-1-8 is the largest BST)
};

// Run the main method
main();








//Optimalll
https://static.takeuforward.org/premium/Binary%20Search%20Trees/FAQs/Largest%20BST%20in%20Binary%20Tree/largestBSTOptimal1.drawio.png-tnXCSOIJ
https://static.takeuforward.org/premium/Binary%20Search%20Trees/FAQs/Largest%20BST%20in%20Binary%20Tree/largestBSTOptimal2.drawio.png-YAPLHVb9

/**
 * Definition for a binary tree node.
 */
class TreeNode {
    constructor(val = 0, left = null, right = null) {
        this.data = val;
        this.left = left;
        this.right = right;
    }
}

// Define NodeValue class separately
class NodeValue {
    constructor(minNode, maxNode, maxSize) {
        this.minNode = minNode;
        this.maxNode = maxNode;
        this.maxSize = maxSize;
    }
}

class Solution {
    // Helper function to recursively find the largest BST subtree.
    largestBSTSubtreeHelper(node) {
        // Base case: if the node is null, return a default NodeValue.
        if (!node) {
            return new NodeValue(Infinity, -Infinity, 0);
        }

        // Recursively get values from the left and right subtrees.
        let left = this.largestBSTSubtreeHelper(node.left);
        let right = this.largestBSTSubtreeHelper(node.right);

        // Check if the current node is a valid BST node.
        if (left.maxNode < node.data && node.data < right.minNode) {
            // Current subtree is a valid BST.
            return new NodeValue(
                Math.min(node.data, left.minNode),
                Math.max(node.data, right.maxNode),
                left.maxSize + right.maxSize + 1
            );
        }

        // Current subtree is not a valid BST.
        return new NodeValue(-Infinity, Infinity, Math.max(left.maxSize, right.maxSize));
    }

    largestBST(root) {
        // Initialize the recursive process and return the size of the largest BST subtree.
        return this.largestBSTSubtreeHelper(root).maxSize;
    }
}

// Main method to demonstrate usage
const main = () => {
    // Example binary tree
    const root = new TreeNode(2);
    root.left = new TreeNode(1);
    root.right = new TreeNode(3);

    const sol = new Solution();
    console.log(sol.largestBST(root));  // Output: 3

    // Additional test case
    const root2 = new TreeNode(10);
    root2.left = new TreeNode(5);
    root2.right = new TreeNode(15);
    root2.left.left = new TreeNode(1);
    root2.left.right = new TreeNode(8);
    root2.right.right = new TreeNode(7);

    console.log(sol.largestBST(root2));  // Output: 3 (The subtree 5-1-8 is the largest BST)
};

// Run the main method
main();



// Complexity Analysis
// Time Complexity :O(N), where N is the number of nodes in the Binary tree as we traverse through all the nodes in the tree. The information update for each nodes takes constant time hence the overall time complexity is O(N) as the tree is traversed once.

// Space Complexity : O(N) , where N is number of nodes in the Binary Tree as for each node we store additional information using a struct class whose new object is initialised.