// Vertical Order Traversal
// 100
// Medium
// Companies
// Hint
// IFQ
// Compute the binary tree's vertical order traversal given its root.

// The left and right children of a node at location (row, col) will be at (row + 1, col - 1) and (row + 1, col + 1), respectively. The tree's root is located at (0, 0).



// The vertical order traversal of a binary tree is a list of top-to-bottom orderings for each column index starting from the leftmost column and ending on the rightmost column. There may be multiple nodes in the same row and same column. In such a case, sort these nodes by their values. Return the binary tree's vertical order traversal.


// Examples:
// Input : root = [3, 9, 20, null, null, 15, 7]

// Output : [ [9] , [3, 15] , [20] , [7] ]

// Explanation :

// Column -1: Only node 9 is in this column.

// Column 0: Nodes 3 and 15 are in this column in that order from top to bottom.

// Column 1: Only node 20 is in this column.

// Column 2: Only node 7 is in this column.
https://static.takeuforward.org/content/ProblemSetter-Ys33Ay3r


// Input : root = [1, 2, 3, 4, 5, 6, 7]

// Output : [ [4] , [2] , [1, 5, 6] , [3] , [7] ]

// Explanation :

// Column -2: Only node 4 is in this column.

// Column -1: Only node 2 is in this column.

// Column 0: Nodes 1, 5, and 6 are in this column.1 is at the top, so it comes first. 5 and 6 are at the same position (2, 0), so we order them by their value, 5 before 6.

// Column 1: Only node 3 is in this column.

// Column 2: Only node 7 is in this column.

https://static.takeuforward.org/content/ProblemSetter-_KMwKgfE

// Input : root = [5, 1, 2, 8, null, 4, 5, null, 6]

// Output:
// [ [8], [5, 4], [1, 6], [2], [5] ]
// [ [8], [5, 4], [1, 6], [5], [2] ]
// [ [8], [1, 6], [5, 4], [2], [5] ]
// [ [8], [1, 6], [5, 4], [5], [2] ]

// Submit
// Constraints:
// 1 <= Number of Nodes <= 104
// -103 <= Node.val <= 103

// Hint 1
// Use a dictionary (column_map) where the key is the column index and the value is a list of (row, value) tuples. Traverse the tree using BFS (queue-based approach) or DFS (recursion). At each node (row, col), store (row, value) in the column_map[col].

// Hint 2
// After traversal, extract values from column_map and sort them: Primary Sorting: By increasing column index (col). Secondary Sorting: Within each column, sort first by row and then by value (if the row is the same).

https://static.takeuforward.org/premium/Binary%20Trees/FAQs/Vertical%20Order%20Traversal/Vertical%20order%20traversal%20-%201.png-LypIr9ZR
https://static.takeuforward.org/premium/Binary%20Trees/FAQs/Vertical%20Order%20Traversal/Vertical%20order%20traversal%20-%202.png-ZDDCvnYv
https://static.takeuforward.org/premium/Binary%20Trees/FAQs/Vertical%20Order%20Traversal/Vertical%20order%20traversal%20-%203.png-VNhUDhQP
https://static.takeuforward.org/premium/Binary%20Trees/FAQs/Vertical%20Order%20Traversal/Vertical%20order%20traversal%20-%204.png-ZFYQ99J1
https://static.takeuforward.org/premium/Binary%20Trees/FAQs/Vertical%20Order%20Traversal/Vertical%20order%20traversal%20-%205.png-VNg3cpCA
https://static.takeuforward.org/premium/Binary%20Trees/FAQs/Vertical%20Order%20Traversal/Vertical%20order%20traversal%20-%206.png-8yoOvng9
https://static.takeuforward.org/premium/Binary%20Trees/FAQs/Vertical%20Order%20Traversal/Vertical%20order%20traversal%20-%207.png-SA4dTmvR
https://static.takeuforward.org/premium/Binary%20Trees/FAQs/Vertical%20Order%20Traversal/Vertical%20order%20traversal%20-%208.png-QH1NHE3z




// Definition for a binary tree node.
class TreeNode {
    constructor(val = 0, left = null, right = null){
        this.data = val;
        this.left = left;
        this.right = right;
      }
}


class Solution {
    verticalTraversal(root) {
        // If the root is null, return an empty array
        if (!root) {
            return [];
        }

        // Map to store the nodes at each vertical distance and level
        const nodesMap = new Map();

        // Queue for BFS traversal (stores node along with its x and y coordinates)
        const queue = [{ node: root, x: 0, y: 0 }];

        // Perform BFS
        while (queue.length > 0) {
            const { node, x, y } = queue.shift();

            // Add the node's value to the map at the correct x and y
            if (!nodesMap.has(x)) {
                nodesMap.set(x, new Map());
            }
            if (!nodesMap.get(x).has(y)) {
                nodesMap.get(x).set(y, []);
            }
            nodesMap.get(x).get(y).push(node.data);

            // Add the left child with updated coordinates to the queue
            if (node.left) {
                queue.push({ node: node.left, x: x - 1, y: y + 1 });
            }

            // Add the right child with updated coordinates to the queue
            if (node.right) {
                queue.push({ node: node.right, x: x + 1, y: y + 1 });
            }
        }

        // Prepare the result by sorting keys and compiling nodes
        const result = [];
        const sortedXKeys = Array.from(nodesMap.keys()).sort((a, b) => a - b);

        for (const x of sortedXKeys) {
            const yMap = nodesMap.get(x);
            const sortedYKeys = Array.from(yMap.keys()).sort((a, b) => a - b);
            const column = [];

            for (const y of sortedYKeys) {
                const nodes = yMap.get(y);
                nodes.sort((a, b) => a - b);
                column.push(...nodes);
            }

            result.push(column);
        }

        return result;
    }
}

// Main method to test the verticalTraversal function
// Creating a binary tree
const root = new TreeNode(1);
root.left = new TreeNode(2);
root.right = new TreeNode(3);
root.left.left = new TreeNode(4);
root.left.right = new TreeNode(5);
root.right.left = new TreeNode(6);
root.right.right = new TreeNode(7);

// Creating an instance of Solution
const sol = new Solution();

// Getting the vertical order traversal
const result = sol.verticalTraversal(root);

// Printing the result
console.log("Vertical Order Traversal:", result);





// Complexity Analysis
// Time Complexity:O(N * log2N * log2N * log2N) : This complexity arises from performing postorder traversal using BFS, where each node's insertion and retrieval operations in nested maps take logarithmic time. Overall, it reflects the combined cost of processing each node and managing the node mappings.

// Space Complexity: O(N + N/2) : The space usage is dominated by the map storing nodes by their