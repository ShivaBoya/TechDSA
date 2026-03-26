// Floor and Ceil in a BST
// 100
// Easy
// Companies
// Hint
// IFQ
// Given a root of binary search tree and a key(node) value, find the floor and ceil value for that particular key value.

// Floor Value Node: Node with the greatest data lesser than or equal to the key value. 
// Ceil Value Node: Node with the smallest data larger than or equal to the key value.
// If a particular floor or ceil value is not present then output -1.


// Examples:
// Input : root = [8, 4, 12, 2, 6, 10, 14] , key = 11

// Output : [10, 12]

// Explanation :
https://static.takeuforward.org/content/ProblemSetter-eDbjy9Um


// Input : root = [8, 4, 12, 2, 6, 10, 14] , key = 15

// Output : [14, -1]

// Explanation :

https://static.takeuforward.org/content/ProblemSetter-D00IL4KV

// Input : root = [8, 4, 12, 2, 6, 10, 14] , key = 1

// Output:
// [2, 4]
// [-1, 2]
// [-1, 14]
// [4, 6]

// Submit
// Constraints:
// 1 <= Number of Nodes <= 5000
// 1 <= Node.val <= 107
// 1 <= key <= 107

// Hint 1
// "Traverse the BST while updating floor and ceil. If key == root.val, Floor = key, Ceil = key (since key exists in BST). If key < root.val, Update ceil = root.val and Move left. If key > root.val, Update floor = root.val and Move right."

// Hint 2
// "Recursively explore the BST based on key, updating floor and ceil dynamically. The base case occurs when we reach a null node."







//Foolr
// Definition for a binary tree node.
class TreeNode {
    constructor(val = 0, left = null, right = null) {
        this.data = val;
        this.left = left;
        this.right = right;
    }
}

class Solution {
    floorCeilOfBST(root, key) {
        // Initialize the floor and ceil values
        let floor = -1;
        let ceil  = -1;
        
        // Find the floor value
        let current = root;
        while (current !== null) {
            if (current.data === key) {
                // Exact match
                floor = current.data;
                break;
            } else if (current.data < key) {
                // Possible floor, go right for closer match
                floor = current.data;
                current = current.right;
            } else {
                // Too large, go left
                current = current.left;
            }
        }
        
        // Find the ceil value
        current = root;
        while (current !== null) {
            if (current.data === key) {
                // Exact match
                ceil = current.data;
                break;
            } else if (current.data > key) {
                // Possible ceil, go left for closer match
                ceil = current.data;
                current = current.left;
            } else {
                // Too small, go right
                current = current.right;
            }
        }
        
        return [floor, ceil];
    }
}

// Utility function to insert a new node with given key in BST
function insert(node, key) {
    if (node === null) return new TreeNode(key);
    if (key < node.data) {
        node.left = insert(node.left, key);
    } else if (key > node.data) {
        node.right = insert(node.right, key);
    }
    return node;
}

// Example usage:
let root = null;
root = insert(root, 8);
insert(root, 4);
insert(root, 12);
insert(root, 2);
insert(root, 6);
insert(root, 10);
insert(root, 14);

const sol = new Solution();
const key = 11;
const [floor, ceil] = sol.floorCeilOfBST(root, key);
console.log(`Floor: ${floor}, Ceil: ${ceil}`);





// Complexity Analysis
// Time Complexity : O(H) where h is the height of the BST, since we traverse down the tree once for each of the floor and ceil searches

// Space Complexity : O(1) as we only use a constant amount of extra space for storing the floor and ceil values.


//Celling



// Definition for a binary tree node.
class TreeNode {
    constructor(val = 0, left = null, right = null) {
        this.data = val;
        this.left = left;
        this.right = right;
    }
}

class Solution {
    floorCeilOfBST(root, key) {
        // Initialize the floor and ceil values
        let floor = -1;
        let ceil  = -1;
        
        // Find the floor value
        let current = root;
        while (current !== null) {
            if (current.data === key) {
                // Exact match
                floor = current.data;
                break;
            } else if (current.data < key) {
                // Possible floor, go right for closer match
                floor = current.data;
                current = current.right;
            } else {
                // Too large, go left
                current = current.left;
            }
        }
        
        // Find the ceil value
        current = root;
        while (current !== null) {
            if (current.data === key) {
                // Exact match
                ceil = current.data;
                break;
            } else if (current.data > key) {
                // Possible ceil, go left for closer match
                ceil = current.data;
                current = current.left;
            } else {
                // Too small, go right
                current = current.right;
            }
        }
        
        return [floor, ceil];
    }
}

// Utility function to insert a new node with given key in BST
function insert(node, key) {
    if (node === null) return new TreeNode(key);
    if (key < node.data) {
        node.left = insert(node.left, key);
    } else if (key > node.data) {
        node.right = insert(node.right, key);
    }
    return node;
}

// Example usage:
let root = null;
root = insert(root, 8);
insert(root, 4);
insert(root, 12);
insert(root, 2);
insert(root, 6);
insert(root, 10);
insert(root, 14);

const sol = new Solution();
const key = 11;
const [floor, ceil] = sol.floorCeilOfBST(root, key);
console.log(`Floor: ${floor}, Ceil: ${ceil}`);




// Complexity Analysis
// Time Complexity : O(H) where h is the height of the BST, since we traverse down the tree once for each of the floor and ceil searches

// Space Complexity : O(1) as we only use a constant amount of extra space for storing the floor and ceil values.
