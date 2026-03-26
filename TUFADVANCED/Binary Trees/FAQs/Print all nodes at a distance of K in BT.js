// Print all nodes at a distance of K in BT
// 100
// Hard
// Companies
// Hint
// IFQ
// Given the root of a binary tree, the value of a target node target, and an integer k. Return an array of the values of all nodes that have a distance k from the target node.



// The answer can be returned in any order (N represents null).


// Examples:
// Input : root = [3, 5, 1, 6, 2, 0, 8, N, N, 7, 4] , target = 5, k = 2

// Output : [1, 4, 7]

// Explanation : The nodes that are a distance 2 from the target node (with value 5) have values 7, 4, and 1.
https://static.takeuforward.org/content/ProblemSetter-X7lrwOO7


// Input : root = [3, 5, 1, 6, 2, 0, 8, N, N, 7, 4] , target = 5, k = 3

// Output : [0, 8]

// Explanation : The nodes that are a distance 3 from the target node (with value 5) have values 0, 8.

https://static.takeuforward.org/content/ProblemSetter-8qwA6bD3

// Input : root = [5, 1, 2, 8, 10, 4, 5, null, 6], target = 10, k = 3

// Output:
// [2, 6]
// [1, 4]
// [8, 2]
// [5, 4]

// Submit
// Constraints:
// 1 <= Number of Nodes <= 103
// -104 <= Node.val <= 104
// All the values Node.val are unique.
// target is the value of one of the nodes in the tree
// 0 <= k <= 103

// Hint 1
// Use DFS or BFS to build a graph (adjacency list) where: Each node points to its left and right children. Each node points to its parent (establishing bidirectional links).

// Hint 2
// Start from the target node and use BFS to traverse exactly k levels. Keep track of visited nodes to avoid cycles. Once BFS reaches level k, store all nodes and return them.

https://static.takeuforward.org/premium/Binary%20Trees/FAQs/Print%20all%20nodes%20at%20a%20distance%20of%20K%20in%20BT/Print%20all%20node%20at%20k%20distance%20-%201.png-1_zKjCyt
https://static.takeuforward.org/premium/Binary%20Trees/FAQs/Print%20all%20nodes%20at%20a%20distance%20of%20K%20in%20BT/Print%20all%20node%20at%20k%20distance%20-%202.png-RY76LJAF
https://static.takeuforward.org/premium/Binary%20Trees/FAQs/Print%20all%20nodes%20at%20a%20distance%20of%20K%20in%20BT/Print%20all%20node%20at%20k%20distance%20-%203.png-k2W89a4I
https://static.takeuforward.org/premium/Binary%20Trees/FAQs/Print%20all%20nodes%20at%20a%20distance%20of%20K%20in%20BT/Print%20all%20node%20at%20k%20distance%20-%204.png-VA_0nKPb
https://static.takeuforward.org/premium/Binary%20Trees/FAQs/Print%20all%20nodes%20at%20a%20distance%20of%20K%20in%20BT/Print%20all%20node%20at%20k%20distance%20-%205.png-72SwZwGl
https://static.takeuforward.org/premium/Binary%20Trees/FAQs/Print%20all%20nodes%20at%20a%20distance%20of%20K%20in%20BT/Print%20all%20node%20at%20k%20distance%20-%206.png-dJkEmeBl
https://static.takeuforward.org/premium/Binary%20Trees/FAQs/Print%20all%20nodes%20at%20a%20distance%20of%20K%20in%20BT/Print%20all%20node%20at%20k%20distance%20-%207.png-a0HxG2Er
https://static.takeuforward.org/premium/Binary%20Trees/FAQs/Print%20all%20nodes%20at%20a%20distance%20of%20K%20in%20BT/Print%20all%20node%20at%20k%20distance%20-%208.png-0i3ZdFJr
https://static.takeuforward.org/premium/Binary%20Trees/FAQs/Print%20all%20nodes%20at%20a%20distance%20of%20K%20in%20BT/Print%20all%20node%20at%20k%20distance%20-%209.png-wIOTvDpr


https://static.takeuforward.org/premium/Binary%20Trees/FAQs/Print%20all%20nodes%20at%20a%20distance%20of%20K%20in%20BT/-zDkcT6rn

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
    distanceK(root, target, k) {
        // Step 1: Create a map to store the parent of each node
        const parentMap = new Map();
        const queue = [root];

        while (queue.length > 0) {
            const node = queue.shift();
            // If the left child exists, map its parent and push it into the queue
            if (node.left) {
                parentMap.set(node.left, node);
                queue.push(node.left);
            }
            // If the right child exists, map its parent and push it into the queue
            if (node.right) {
                parentMap.set(node.right, node);
                queue.push(node.right);
            }
        }

        // Step 2: Use BFS to find all nodes at distance k from the target
        const result = [];
        const visited = new Set();
        queue.push(target);
        visited.add(target);
        let currentDistance = 0;

        // Continue BFS until the desired distance is reached
        while (queue.length > 0) {
            if (currentDistance === k) {
                // Collect all nodes at distance k
                for (const node of queue) {
                    result.push(node.data);
                }
                return result;
            }
            const size = queue.length;
            for (let i = 0; i < size; i++) {
                const node = queue.shift();
                // Check left child
                if (node.left && !visited.has(node.left)) {
                    queue.push(node.left);
                    visited.add(node.left);
                }
                // Check right child
                if (node.right && !visited.has(node.right)) {
                    queue.push(node.right);
                    visited.add(node.right);
                }
                // Check parent
                if (parentMap.has(node) && !visited.has(parentMap.get(node))) {
                    queue.push(parentMap.get(node));
                    visited.add(parentMap.get(node));
                }
            }
            currentDistance++;
        }

        return result;
    }
}

// Helper function to create a binary tree from an array
function createTree(nodes, index = 0) {
    if (index < nodes.length && nodes[index] !== null) {
        const root = new TreeNode(nodes[index]);
        root.left = createTree(nodes, 2 * index + 1);
        root.right = createTree(nodes, 2 * index + 2);
        return root;
    }
    return null;
}

// Main function to test the distanceK method
function main() {
    const nodes = [3, 5, 1, 6, 2, 0, 8, null, null, 7, 4];
    const root = createTree(nodes);
    const target = root.left; // Node with value 5
    const k = 2;

    const sol = new Solution();
    const result = sol.distanceK(root, target, k);

    console.log(`Nodes at distance ${k} from target node are: ${result}`);
}

// Run the main function
main();




// Complexity Analysis
// Time Complexity: Traversing the tree to create the parent hashmap requires visiting each node once (O(N)), exploring all nodes at a distance of 'K' in the worst case is O(N), and the logarithmic lookup time for the hashmap is O(log N). Therefore, the overall time complexity simplifies to O(N).

// Space Complexity: The space complexity is determined by the data structures used: O(N) for the parent hashmap, O(N) for the DFS queue, and O(N) for the visited hashmap. Thus, the total space complexity is O(N).