// Serialize and De-serialize BT
// 100
// Hard
// Companies
// Hint
// IFQ
// Serialization is converting a data structure or object into a sequence of bits so that it can be stored in a file or memory buffer, or transmitted across a network connection link to be reconstructed later in the same or another computer environment.



// Design an algorithm to serialize and deserialize a binary tree. There is no restriction on how your serialization/deserialization algorithm should work. Ensure that a binary tree can be serialized to a string, and this string can be deserialized to the original tree structure.



// The encoded string should be as compact as possible.


// Examples:
// Input : root = [2, 1, 3]

// Output : [2, 1, 3]

// Input : root = [7, 3, 15, null, null, 9, 20]

// Output : [7, 3, 15, null, null, 9, 20]

// Input : root = [10, 20, 30, 40, 50, 60]

// Output:
// [10, 20, 30, 40, 50, 60]
// [10, 30, 20, 40, 50, 60]
// [10, 20, 30, 50, 40, 60]
// [10, 20, 40, 30, 50, 60]

// Submit
// Constraints:
// 1 <= Number of Nodes <= 104
// 0 <= Node.val <= 104

// Similar Problems

// Hint 1
// Serialization: Use BFS (level-order traversal) to process nodes. Store null values for missing children to maintain tree structure. Use comma-separated values (CSV format). Use Preorder traversal (Root → Left → Right). Store "N" (or null) for missing children.

// Hint 2
// Deserialization: Read the string and split it into nodes. Use a queue to rebuild the tree level by level. Read values sequentially and recursively reconstruct the tree.
//Dry run


https://static.takeuforward.org/premium/Binary%20Trees/Construction%20Problems/Serialize%20and%20De-serialize%20BT/Serialisation%20-%201.png-xhxwfOIA
https://static.takeuforward.org/premium/Binary%20Trees/Construction%20Problems/Serialize%20and%20De-serialize%20BT/Serialisation%20-%202.png-duOupyYR
https://static.takeuforward.org/premium/Binary%20Trees/Construction%20Problems/Serialize%20and%20De-serialize%20BT/Serialisation%20-%203.png-asdByNpx
https://static.takeuforward.org/premium/Binary%20Trees/Construction%20Problems/Serialize%20and%20De-serialize%20BT/Serialisation%20-%204.png-GULuuegq
https://static.takeuforward.org/premium/Binary%20Trees/Construction%20Problems/Serialize%20and%20De-serialize%20BT/Serialisation%20-%205.png-Kx_XWjTn
https://static.takeuforward.org/premium/Binary%20Trees/Construction%20Problems/Serialize%20and%20De-serialize%20BT/Serialisation%20-%206.png-r0NhRjHO






https://static.takeuforward.org/premium/Binary%20Trees/Construction%20Problems/Serialize%20and%20De-serialize%20BT/Deserialisation%20-%201.png-6c4H5au7
https://static.takeuforward.org/premium/Binary%20Trees/Construction%20Problems/Serialize%20and%20De-serialize%20BT/Deserialisation%20-%202.png-Y4vxFxtG
https://static.takeuforward.org/premium/Binary%20Trees/Construction%20Problems/Serialize%20and%20De-serialize%20BT/Deserialisation%20-%203.png-Z_7ZzRQT
https://static.takeuforward.org/premium/Binary%20Trees/Construction%20Problems/Serialize%20and%20De-serialize%20BT/Deserialisation%20-%204.png-qSgOm2SV
https://static.takeuforward.org/premium/Binary%20Trees/Construction%20Problems/Serialize%20and%20De-serialize%20BT/Deserialisation%20-%205.png-OmIyKyUt


// Definition for a binary tree node.
  class TreeNode {
       constructor(val = 0, left = null, right = null){
           this.data = val;
           this.left = left;
           this.right = right;
       }
  }
 
class Solution {
  // Encodes the tree into a single string
  serialize(root) {
    if (root === null) {
      return "";
    }

    // Initialize an empty string to store the serialized data
    let result = [];
    // Use a queue for level-order traversal
    let queue = [root];

    // Perform level-order traversal
    while (queue.length) {
      let node = queue.shift();
      if (node === null) {
        result.push("#");
      } else {
        result.push(node.data);
        // Push the left and right children to the queue for further traversal
        queue.push(node.left);
        queue.push(node.right);
      }
    }

    // Return the serialized string
    return result.join(",");
  }

  // Decode the encoded data to a tree
  deserialize(data) {
    if (data === "") {
      return null;
    }

    // Use a string tokenizer to extract node values
    let nodes = data.split(",");
    // Read the root value from the serialized data
    let root = new TreeNode(parseInt(nodes.shift()));

    // Use a queue for level-order traversal
    let queue = [root];

    // Perform level-order traversal to reconstruct the tree
    while (queue.length) {
      let node = queue.shift();

      // Read the value of the left child from the serialized data
      let leftVal = nodes.shift();
      if (leftVal !== "#") {
        let leftNode = new TreeNode(parseInt(leftVal));
        node.left = leftNode;
        queue.push(leftNode);
      }

      // Read the value of the right child from the serialized data
      let rightVal = nodes.shift();
      if (rightVal !== "#") {
        let rightNode = new TreeNode(parseInt(rightVal));
        node.right = rightNode;
        queue.push(rightNode);
      }
    }

    // Return the reconstructed root of the tree
    return root;
  }
}

// Testing the Solution
function inorder(root) {
  if (root === null) {
    return;
  }
  inorder(root.left);
  console.log(root.data + " ");
  inorder(root.right);
}

// Create the binary tree
let root = new TreeNode(1);
root.left = new TreeNode(2);
root.right = new TreeNode(3);
root.right.left = new TreeNode(4);
root.right.right = new TreeNode(5);

let solution = new Solution();
console.log("Original Tree:");
inorder(root);

let serialized = solution.serialize(root);
console.log("Serialized:", serialized);

let deserialized = solution.deserialize(serialized);
console.log("Tree after deserialization:");
inorder(deserialized);




// Complexity Analysis
// Time Complexity: O(N) Both serialize and deserialize functions have a time complexity of O(N), where N is the number of nodes in the tree. This is because each function processes every node once.

// Space Complexity: O(N) Both serialize and deserialize functions have a space complexity of O(N). This space is used by the queue to hold nodes at various levels of the tree during traversal and reconstruction.