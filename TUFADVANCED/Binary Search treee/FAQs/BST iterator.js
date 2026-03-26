// BST iterator
// 100
// Hard
// Companies
// Hint
// IFQ
// Implement the BSTIterator class that represents an iterator over the in-order traversal of a binary search tree (BST):



// BSTIterator(TreeNode root) Initializes an object of the BSTIterator class. The root of the BST is given as part of the constructor. The pointer should be initialized to a non-existent number smaller than any element in the BST.
// boolean hasNext() Returns true if there exists a number in the traversal to the right of the pointer, otherwise returns false.
// int next() Moves the pointer to the right, then returns the number at the pointer.
// Notice that by initializing the pointer to a non-existent smallest number, the first call to the next() will return the smallest element in the BST.



// Assume that the next() calls will always be valid. That is, there will be at least a next number in the in-order traversal when the next() is called.


// Examples:
// Input : [ "BSTIterator" , "next" , "next" , "hasNext" , "next" , "hasNext" , "next" , "hasNext" , "next" , "hasNext" ] , root = [7, 3, 15, null, null, 9, 20]

// Output : [3, 7, true, 9, true, 15, true, 20, false]

// Explanation :

// BSTIterator bSTIterator = new BSTIterator([7, 3, 15, null, null, 9, 20]);

// bSTIterator.next();  // return 3

// bSTIterator.next();  // return 7

// bSTIterator.hasNext(); // return True

// bSTIterator.next();  // return 9

// bSTIterator.hasNext(); // return True

// bSTIterator.next();  // return 15

// bSTIterator.hasNext(); // return True

// bSTIterator.next();  // return 20

// bSTIterator.hasNext(); // return False

// Input : [ "BSTIterator" , "next" , "next" , "next", "hasNext" , "next" , "hasNext" ] , root = [7, 3, 15, null, null, 9, 20]

// Output : [3, 7, 9, true, 15, true]

// Explanation :

// BSTIterator bSTIterator = new BSTIterator([7, 3, 15, null, null, 9, 20]);

// bSTIterator.next();  // return 3

// bSTIterator.next();  // return 7

// bSTIterator.next(); // return 9

// bSTIterator.hasNext(); // return True

// bSTIterator.next();  // return 15

// bSTIterator.hasNext(); // return True

// Input : [ "BSTIterator" , "next" , "next", "next", "next", "next" , "hasNext" ] , root = [7, 3, 15, null, null, 9, 20]

// Output:
// [3, 7, 9, 15, 20, true]
// [3, 7, 9, 15, 20, false]
// [3, 7, 9, 20, 15, false]
// [3, 7, 9, 20, 15, true]

// Submit
// Constraints:
// 1 <= Number of Nodes <= 104
// At most 104 calls will be made to next and hasNext.
// 0 <= Node.val <= 105

// Hint 1
// "Perform an inorder traversal during initialization and store the elements in an array. next() simply returns the next element from the stored list. hasNext() checks if more elements are available."

// Hint 2
// "Instead of storing all elements, use a stack to simulate recursion. Push all left children first. When next() is called: Pop the top element. Push its right subtree’s leftmost path into the stack.




//Brute
https://static.takeuforward.org/premium/Binary%20Search%20Trees/FAQs/BST%20iterator/BSTIterator1.drawio.png-T1TKRsbu
https://static.takeuforward.org/premium/Binary%20Search%20Trees/FAQs/BST%20iterator/BSTIterator2.drawio.png-wQtTu4cO
https://static.takeuforward.org/premium/Binary%20Search%20Trees/FAQs/BST%20iterator/BSTIterator3.drawio.png-JzSpny4-
https://static.takeuforward.org/premium/Binary%20Search%20Trees/FAQs/BST%20iterator/BSTIterator4.drawio.png-hWueSVjv
https://static.takeuforward.org/premium/Binary%20Search%20Trees/FAQs/BST%20iterator/BSTIterator5.drawio.png-4gwGopK3



// Definition for a binary tree node.
class TreeNode {
    constructor(val = 0, left = null, right = null){
        this.data = val;
        this.left = left;
        this.right = right;
    }
}

class BSTIterator {
    constructor(root) {
        // Array to store inorder traversal values
        this.values = []; 
        // Index to track the current position
        this.index = -1;  
        // Perform inorder traversal and store values
        this.inorderTraversal(root); 
    }

    hasNext() {
        // True if there are more elements
        return this.index + 1 < this.values.length;
    }

    next() {
        // Increment index and return the next value
        return this.values[++this.index];
    }

    inorderTraversal(node) {
        // Base case: if node is null, return
        if (node === null) return;
        // Recur on the left subtree
        this.inorderTraversal(node.left);
        // Add the current node's value to the array
        this.values.push(node.data);
        // Recur on the right subtree
        this.inorderTraversal(node.right);
    }
}

// Main method to demonstrate the usage of BSTIterator
function main() {
    // Create a sample binary search tree
    const root = new TreeNode(7);
    root.left = new TreeNode(3);
    root.right = new TreeNode(15);
    root.right.left = new TreeNode(9);
    root.right.right = new TreeNode(20);

    // Instantiate the BSTIterator with the root of the tree
    const iterator = new BSTIterator(root);

    // Use the iterator to get the elements in sorted order
    while (iterator.hasNext()) {
        console.log(iterator.next()); // Output: 3 7 9 15 20
    }
}

// Run the main method
main();

// Complexity Analysis
// Time Complexity O(N) where n is the number of nodes in the tree for inorder traversal and constant time O(1) for hasNext and next.

// SpaceComplexity O(N) due to the storage of values from the inorder traversal in an array




//Optimal

https://static.takeuforward.org/premium/Binary%20Search%20Trees/FAQs/BST%20iterator/BSTIteratorOptimal1.drawio.png-xV1J0kNS
https://static.takeuforward.org/premium/Binary%20Search%20Trees/FAQs/BST%20iterator/BSTIteratorOptimal2.drawio.png-5gpEd3SV
https://static.takeuforward.org/premium/Binary%20Search%20Trees/FAQs/BST%20iterator/BSTIteratorOptimal3.drawio.png-7LZBB4Nx
https://static.takeuforward.org/premium/Binary%20Search%20Trees/FAQs/BST%20iterator/BSTIteratorOptimal4.drawio.png-kFa6AxYK
https://static.takeuforward.org/premium/Binary%20Search%20Trees/FAQs/BST%20iterator/BSTIteratorOptimal5.drawio.png-_0DkmgYs
https://static.takeuforward.org/premium/Binary%20Search%20Trees/FAQs/BST%20iterator/BSTIteratorOptimal6.drawio.png-JnOdtuux
https://static.takeuforward.org/premium/Binary%20Search%20Trees/FAQs/BST%20iterator/BSTIteratorOptimal7.drawio.png-tTDjYnVS
https://static.takeuforward.org/premium/Binary%20Search%20Trees/FAQs/BST%20iterator/BSTIteratorOptimal8.drawio.png-oW2f9Mil




// Definition for a binary tree node.
class TreeNode {
     constructor(val = 0, left = null, right = null) {
         this.data = val;
         this.left = left;
         this.right = right;
     }
 }

class BSTIterator {
    constructor(root) {
        this.stack = [];
        this._pushAll(root);
    }

    // Returns true if there is a next element in the iterator
    hasNext() {
        return this.stack.length > 0;
    }

    // Returns the next smallest element in the BST
    next() {
        let temp = this.stack.pop();
        this._pushAll(temp.right);
        return temp.data;
    }

    // Helper function to push all the left nodes onto the stack
    _pushAll(node) {
        while (node !== null) {
            this.stack.push(node);
            node = node.left;
        }
    }
}

// Main method to demonstrate the BSTIterator
const main = () => {
    let root = new TreeNode(7);
    root.left = new TreeNode(3);
    root.right = new TreeNode(15);
    root.right.left = new TreeNode(9);
    root.right.right = new TreeNode(20);

    let iterator = new BSTIterator(root);
    while (iterator.hasNext()) {
        console.log(iterator.next());
    }
}

main();




// Complexity Analysis
// Time Complexity O(1)as next() and hasNext() occur is constant time, the element pushed onto the stack during traversal to the leftmost node and during subsequent traversals will take O(H) time for each traversal.

// Space Complexity : O(H), where H is the height of the tree. This is because, in the worst case, the stack can contain all the nodes from the root to the leftmost leaf node