// Bottom view of BT
// 100
// Medium
// Companies
// Hint
// IFQ
// Given root of binary tree, return the bottom view of the binary tree.



// The bottom view of a binary tree is the set of nodes visible when the tree is viewed from the bottom. Return nodes from the leftmost node to the rightmost node. Also if 2 nodes are outside the shadow of the tree and are at the same position then consider the node that appears later in level traversal.


// Examples:
// Input : root = [20, 8, 22, 5, 3, null, 25, null, null, 10 ,14]

// Output : [5, 10, 3, 14, 25]

// Explanation : From left to right the path is as follows :

// First we encounter node with value 5.

// Then we have nodes 8 , 10 but from bottom only 10 will be visible.

// Next we have 20 , 3 but from bottom only 3 will be visible.

// Next we have 14 , 22 but from bottom only 14 will be visible.

// Then we encounter node with value 25.



// Input : root = [20, 8, 22, 5, 3, 4, 25, null, null, 10 ,14]

// Output : [5, 10, 4, 14, 25]

// Explanation : From left to right the path is as follows :

// First we encounter node with value 5.

// Then we have nodes 8 , 10 but from bottom only 10 will be visible.

// Next we have 20 , 3 and 4. The 3 and 4 will be nodes visible from bottom but as the node 4 appears later from left to right , so only node 4 will be considered visible.

// Next we have 14 , 22 but from bottom only 14 will be visible.

// Then we encounter node with value 25.

https://static.takeuforward.org/content/ProblemSetter-wIMOuKwe

// Input: root = [10, 20, 30, 40, 60]

https://static.takeuforward.org/content/ProblemSetter-T4FlGmqF

https://static.takeuforward.org/content/ProblemSetter-7-5v46eF

// Output:
// [40, 20, 30, 60]
// [40, 20, 60, 30]
// [60, 20, 40, 30]
// [60, 30, 40, 20]

// Submit
// Constraints:
// 1 <= Number of Nodes <= 104
// -103 <= Node.val <= 103

// Similar Problems

// Hint 1
// Use a queue of tuples (node, horizontal_distance), starting with (root, 0). Process each node level by level, ensuring that the last node encountered at each HD is stored.

// Hint 2
// Use a hashmap (bottom_nodes) where: Key: Horizontal Distance (HD). Value: The last node encountered at that HD. As BFS progresses, overwrite the existing value in bottom_nodes[HD] since we need the last encountered

https://static.takeuforward.org/premium/Binary%20Trees/FAQs/Bottom%20view%20of%20BT/Bottom%20view%20-%201.png-Rt2vHgwc
https://static.takeuforward.org/premium/Binary%20Trees/FAQs/Bottom%20view%20of%20BT/Bottom%20view%20-%202.png-F5gNQBop
https://static.takeuforward.org/premium/Binary%20Trees/FAQs/Bottom%20view%20of%20BT/Bottom%20view%20-%203.png-GVOe3pqg
https://static.takeuforward.org/premium/Binary%20Trees/FAQs/Bottom%20view%20of%20BT/Bottom%20view%20-%204.png--gyVhSi8
https://static.takeuforward.org/premium/Binary%20Trees/FAQs/Bottom%20view%20of%20BT/Bottom%20view%20-%205.png-8Gs4Jm-U
https://static.takeuforward.org/premium/Binary%20Trees/FAQs/Bottom%20view%20of%20BT/Bottom%20view%20-%206.png-NObQzAUQ
https://static.takeuforward.org/premium/Binary%20Trees/FAQs/Bottom%20view%20of%20BT/Bottom%20view%20-%207.png-utf8Po31
https://static.takeuforward.org/premium/Binary%20Trees/FAQs/Bottom%20view%20of%20BT/Bottom%20view%20-%208.png-4V5qwDXg


// Definition for a binary tree node.
 class TreeNode {
       constructor(val = 0, left = null, right = null){
           this.data = val;
           this.left = left;
           this.right = right;
 }
  }
 
class Solution {
    bottomView(root) {
        // Array to store the result
        let ans = [];

        // Check if the tree is empty
        if (root === null) {
            return ans;
        }

        // Map to store the bottom view nodes
        // based on their vertical positions
        let mpp = new Map();

        // Queue for BFS traversal, each
        // element is a pair containing node
        // and its vertical position
        let q = [];
        q.push([root, 0]);

        // BFS traversal
        while (q.length > 0) {
            // Retrieve the node and its vertical
            // position from the front of the queue
            let [node, line] = q.shift();

            // Update the map with the node's data
            // for the current vertical position
            mpp.set(line, node.data);

            // Process left child
            if (node.left !== null) {
                // Push the left child with a decreased
                // vertical position into the queue
                q.push([node.left, line - 1]);
            }

            // Process right child
            if (node.right !== null) {
                // Push the right child with an increased
                // vertical position into the queue
                q.push([node.right, line + 1]);
            }
        }

        // Transfer values from the
        // map to the result array
        let keys = Array.from(mpp.keys()).sort((a, b) => a - b);
        for (let key of keys) {
            ans.push(mpp.get(key));
        }

        return ans;
    }
}

// Helper function to create a new TreeNode
function createTreeNode(val) {
    return new TreeNode(val);
}

// Main function to test the solution
function main() {
    // Creating a sample binary tree
    let root = createTreeNode(1);
    root.left = createTreeNode(2);
    root.left.left = createTreeNode(4);
    root.left.right = createTreeNode(10);
    root.left.left.right = createTreeNode(5);
    root.left.left.right.right = createTreeNode(6);
    root.right = createTreeNode(3);
    root.right.right = createTreeNode(10);
    root.right.left = createTreeNode(9);

    let solution = new Solution();

    // Get the Bottom View traversal
    let bottomView = solution.bottomView(root);

    // Print the result
    console.log("Bottom View Traversal: ");
    for (let node of bottomView) {
        console.log(node + " ");
    }
}

main();






// Complexity Analysis
// Time Complexity: O(N*logN), where N is the number of nodes in the binary tree.
// This arises from visiting each node exactly once during the BFS traversal that takes O(N) time. Each node is then inserted in the map, taking O(logH) (where H is the number of unique horizontal distances, which can be up to N in the worst case) time. Thus, in the worst case, the overall time complexity comes out to be O(N*logN).

// Space Complexity: O(N), where N represents the number of nodes in the binary tree.
// The main space-consuming data structure is the queue used for BFS traversal. In the worst case of a balanced binary tree, the queue will have at most N/2 nodes, representing the maximum width of the tree.