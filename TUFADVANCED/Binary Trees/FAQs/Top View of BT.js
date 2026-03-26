// Top View of BT
// 100
// Medium
// Companies
// Hint
// IFQ
// Given the root of a binary tree, return the top view of the binary tree.



// Top view of a binary tree is the set of nodes visible when the tree is viewed from the top. Return nodes from the leftmost node to the rightmost node. Also if 2 nodes are outside the shadow of the tree and are at the same position then consider the left ones only(i.e. leftmost). 


// Examples:
// Input : root = [1, 2, 3, 4, 5, 6, 7]

// Output : [4, 2, 1, 3, 7]

// Explanation :



// Input : root = [10, 20, 30, 40, 60, 90, 100]

// Output : [40, 20, 10, 30, 100]

// Explanation :



// Input : root = [5, 1, 2, 8, null, 4, 5, null, 6]

// Output:
// [8, 1, 5, 5, 2]
// [8, 1, 5, 2, 5]
// [8, 5, 1, 2, 5]
// [8, 5, 1, 5, 2]

// Submit
// Constraints:
// 1 <= Number of Nodes <= 104
// -103 <= Node.val <= 103

// Similar Problems

// Hint 1
// Use a queue of tuples (node, horizontal_distance), starting with (root, 0). Process each node level by level, ensuring that we encounter nodes in top-to-bottom order.

// Hint 2
// Use a hashmap (top_nodes) where: Key: Horizontal Distance (HD). Value: First node encountered at that HD. If an HD is encountered for the first time, store the node’s value.
https://static.takeuforward.org/premium/Binary%20Trees/FAQs/Top%20View%20of%20BT/-xGMh0zUH

https://static.takeuforward.org/premium/Binary%20Trees/FAQs/Top%20View%20of%20BT/Top%20view%20-%201.png-7x9ulBWP
https://static.takeuforward.org/premium/Binary%20Trees/FAQs/Top%20View%20of%20BT/Top%20view%20-%202.png-JHz7pZB7
https://static.takeuforward.org/premium/Binary%20Trees/FAQs/Top%20View%20of%20BT/Top%20view%20-%203.png-a5B360PJ
https://static.takeuforward.org/premium/Binary%20Trees/FAQs/Top%20View%20of%20BT/Top%20view%20-%204.png-Xoo8_i_r
https://static.takeuforward.org/premium/Binary%20Trees/FAQs/Top%20View%20of%20BT/Top%20view%20-%205.png-XUV0JL-m
https://static.takeuforward.org/premium/Binary%20Trees/FAQs/Top%20View%20of%20BT/Top%20view%20-%206.png-uSwzuEnW
https://static.takeuforward.org/premium/Binary%20Trees/FAQs/Top%20View%20of%20BT/Top%20view%20-%207.png-koy5dvJy
https://static.takeuforward.org/premium/Binary%20Trees/FAQs/Top%20View%20of%20BT/Top%20view%20-%208.png-UDlIckm0





// Definition for a binary tree node
class TreeNode {
    constructor(val = 0, left = null, right = null) {
        this.data = val;
        this.left = left;
        this.right = right;
    }
}

class Solution {
    // Function to return the top view of the binary tree
    topView(root) {
        // Array to store the result
        const ans = [];
        
        // Check if the tree is empty
        if (root === null) {
            return ans;
        }
        
        // Map to store the top view nodes based on their vertical positions
        const mpp = new Map();
        
        // Queue for BFS traversal, each element is a pair containing node and its vertical position
        const q = [{ node: root, line: 0 }];
        
        // BFS traversal
        while (q.length > 0) {
            // Retrieve the node and its vertical position from the front of the queue
            const { node, line } = q.shift();
            
            // If the vertical position is not already in the map, add the node's data to the map
            if (!mpp.has(line)) {
                mpp.set(line, node.data);
            }
            
            // Process left child
            if (node.left !== null) {
                // Push the left child with a decreased vertical position into the queue
                q.push({ node: node.left, line: line - 1 });
            }
            
            // Process right child
            if (node.right !== null) {
                // Push the right child with an increased vertical position into the queue
                q.push({ node: node.right, line: line + 1 });
            }
        }
        
        // Transfer values from the map to the result array
        Array.from(mpp.keys()).sort((a, b) => a - b).forEach(key => {
            ans.push(mpp.get(key));
        });
        
        return ans;
    }
}

// Creating a sample binary tree
const root = new TreeNode(1);
root.left = new TreeNode(2);
root.left.left = new TreeNode(4);
root.left.right = new TreeNode(10);
root.left.left.right = new TreeNode(5);
root.left.left.right.right = new TreeNode(6);
root.right = new TreeNode(3);
root.right.right = new TreeNode(10);
root.right.left = new TreeNode(9);

const solution = new Solution();

// Get the top view traversal
const topView = solution.topView(root);

// Print the result
console.log("Top View Traversal:");
console.log(topView.join(" "));






// Complexity Analysis
// Time Complexity: O(N*logN), where N is the number of nodes in the Binary Tree.
// This complexity arises because the algorithm performs a Breadth-First Search (BFS) traversal of the tree, visiting each node exactly once. And during the traversal, various map operations are performed which take logK complexity where K can be N in the worst case. Thus, the overall time complexity comes out to be O(N*logN).

// Space Complexity: O(N) : The space complexity of the algorithm is O(N), where N is the number of nodes in the Binary Tree. This space is primarily consumed by the queue used for BFS traversal, which can hold up to N/2 nodes in the worst case scenario of a balanced tree. Additionally, a map is used to store nodes based on their vertical positions, potentially also using up to N/2 entries in the worst case. Therefore, the overall space usage is proportional to the maximum width of the tree at any level.