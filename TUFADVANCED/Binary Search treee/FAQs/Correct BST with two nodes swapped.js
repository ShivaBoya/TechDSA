// Correct BST with two nodes swapped
// 100
// Hard
// Companies
// Hint
// IFQ
// Given the root of a binary search tree (BST), where the values of exactly two nodes of the tree were swapped by mistake.Recover the tree without changing its structure.


// Examples:
// Input : root = [1, 3, null, null, 2]

// Output : [3, 1, null, null, 2]

// Explanation : 3 cannot be a left child of 1 because 3 > 1. Swapping 1 and 3 makes the BST valid.


https://static.takeuforward.org/content/ProblemSetter-H4VTAoRO

https://static.takeuforward.org/content/ProblemSetter-pNPXRXCn


// Input : root = [3, 1, 4, null, null, 2]

// Output : [2, 1, 4, null, null, 3]

// Explanation : 2 cannot be in the right subtree of 3 because 2 < 3. Swapping 2 and 3 makes the BST valid.

https://static.takeuforward.org/content/ProblemSetter-kVLnOMb9

// Input : root = [2, 1, 3, null, null, 4]

// Output:
// [2, 1, 3, null, null, 4]
// [2, 1, null, 4, null, 3]
// [2, 1, 4, null, null, 3]
// [2, 1, 4, 3]

// Submit
// Constraints:
// 1 <= Number of Nodes <= 104
// -231 <= Node.val <= 231 - 1

// Hint 1
// "As we traverse in inorder (Left → Root → Right), the correct sequence should be in ascending order. If prev.val > curr.val, we found an out-of-order pair."

// Hint 2
// "Perform Morris Traversal to detect swapped nodes in O(1) space. Identify two misplaced nodes during traversal. Swap their values to restore BST properties."


https://static.takeuforward.org/premium/Binary%20Search%20Trees/FAQs/Correct%20BST%20with%20two%20nodes%20swapped/correctBST1.drawio.png-Bnj2v7_K
https://static.takeuforward.org/premium/Binary%20Search%20Trees/FAQs/Correct%20BST%20with%20two%20nodes%20swapped/correctBST2.drawio.png-BFmh7yru
https://static.takeuforward.org/premium/Binary%20Search%20Trees/FAQs/Correct%20BST%20with%20two%20nodes%20swapped/correctBST3.drawio.png-lZJVrR19
https://static.takeuforward.org/premium/Binary%20Search%20Trees/FAQs/Correct%20BST%20with%20two%20nodes%20swapped/correctBST4.drawio.png-UkEd6xo1
https://static.takeuforward.org/premium/Binary%20Search%20Trees/FAQs/Correct%20BST%20with%20two%20nodes%20swapped/correctBST5.drawio.png-fDTmsnPG





class TreeNode {
    constructor(val) {
        this.data = val;
        this.left = null;
        this.right = null;
    }
}

class Solution {
    constructor() {
        this.inorderValues = [];
        this.index = 0;
    }

    recoverTree(root) {
        // Step 1: Collect node values via inorder traversal
        this.collectInorder(root);

        // Step 2: Sort the values to get correct inorder sequence
        this.inorderValues.sort((a, b) => a - b);

        // Step 3: Traverse again and assign sorted values back
        this.restoreInorder(root);
    }

    collectInorder(root) {
        if (!root) return;
        this.collectInorder(root.left);
        this.inorderValues.push(root.data);
        this.collectInorder(root.right);
    }

    restoreInorder(root) {
        if (!root) return;
        this.restoreInorder(root.left);
        root.data = this.inorderValues[this.index++];
        this.restoreInorder(root.right);
    }
}

// Helper to build tree using level order array
function insertLevelOrder(arr, i) {
    if (i >= arr.length || arr[i] === null) return null;
    let root = new TreeNode(arr[i]);
    root.left = insertLevelOrder(arr, 2 * i + 1);
    root.right = insertLevelOrder(arr, 2 * i + 2);
    return root;
}

// Helper to print inorder traversal
function inorderPrint(root) {
    if (!root) return;
    inorderPrint(root.left);
    process.stdout.write(root.data + " ");
    inorderPrint(root.right);
}

// Driver code
let nodes = [1, 3, null, null, 2];
let root = insertLevelOrder(nodes, 0);

let sol = new Solution();
sol.recoverTree(root);
inorderPrint(root); // Output should be sorted inorder






// Complexity Analysis
// Time Complexity: O(N*logN), where N is the number of nodes in the tree.
// The inorder traversal takes O(N) time. Sorting the inorder traversal takes O(N*logN) time. Traversing the tree again to correct it will take another O(N) time. Hence, the total complexity becomes O(2N + N*logN) or simply O(N*logN).

// Space Complexity: O(N)
// Storing the inorder traversal takes O(N) space and the recursive stack space required to compute the inorder traversal recursively is O(H), where H is the height of the tree. In worst cases (in case of skew tree), H is equivalent to N. Hence, the overall space complexity becomes O(N) + O(H) or simply O(N).