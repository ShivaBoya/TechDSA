// Requirements needed to construct a unique BT
// 100
// Medium
// Companies
// Hint
// IFQ
// Given a pair of tree traversal, return true if a unique binary tree can be constructed otherwise false. Each traversal is represented with integer: 1 -> Preorder , 2 -> Inorder , 3 -> Postorder.


// Examples:
// Input : 1 2

// Output : true 

// Explanation : Answer is True.

// It is possible to construct a unique binary tree. This is because the preorder traversal provides the root of the tree, and the inorder traversal helps determine the left and right subtrees.

// Input : 2 2

// Output : false

// Explanation : Two inorder traversals are insufficient to uniquely determine a binary tree.

// Input : 1 3

// Output:
// false
// true

// Submit
// Constraints:
// 1 <= a, b <= 3

// Hint 1
// Given two types of tree traversals, we need to determine if a unique binary tree can be reconstructed. Each traversal is represented by an integer identifier 1 → Preorder Traversal 2 → Inorder Traversal 3 → Postorder Traversal

// Hint 2
// A binary tree can only be uniquely constructed if: One of the traversals must be Inorder, because Inorder preserves the relative position of nodes. The second traversal must be either Preorder or Postorder


https://static.takeuforward.org/premium/Binary%20Trees/Construction%20Problems/Requirements%20needed%20to%20construct%20a%20unique%20BT/-IDv10MYR


https://static.takeuforward.org/premium/Binary%20Trees/Construction%20Problems/Requirements%20needed%20to%20construct%20a%20unique%20BT/1.png-Eza3FJxs
https://static.takeuforward.org/premium/Binary%20Trees/Construction%20Problems/Requirements%20needed%20to%20construct%20a%20unique%20BT/2.png--FPZQLWe
https://static.takeuforward.org/premium/Binary%20Trees/Construction%20Problems/Requirements%20needed%20to%20construct%20a%20unique%20BT/3.png-h5Mx67Yg


https://static.takeuforward.org/premium/Binary%20Trees/Construction%20Problems/Requirements%20needed%20to%20construct%20a%20unique%20BT/1.png-zTaOM-dO
https://static.takeuforward.org/premium/Binary%20Trees/Construction%20Problems/Requirements%20needed%20to%20construct%20a%20unique%20BT/2.png-_4Y5xqTj
https://static.takeuforward.org/premium/Binary%20Trees/Construction%20Problems/Requirements%20needed%20to%20construct%20a%20unique%20BT/3.png-JLY-yriT

https://static.takeuforward.org/premium/Binary%20Trees/Construction%20Problems/Requirements%20needed%20to%20construct%20a%20unique%20BT/-A8SA3f_q
class Solution {
    // Method to check if a unique binary tree can be constructed
    uniqueBinaryTree(a, b) {
        // Return false if both traversals are the same 
       // or if they are preorder and postorder
        return !(a === b || (a === 1 && b === 3) || (a === 3 && b === 1));
    }
}

const solution = new Solution();
// Example test cases
console.log(solution.uniqueBinaryTree(1, 2)); 
console.log(solution.uniqueBinaryTree(1, 3)); 



// Complexity Analysis
// Time Complexity: The time complexity of this solution is O(1) because it involves only a few constant-time comparisons and logical operations. There are no loops or recursive calls that depend on the input size.

// Space Complexity: The space complexity of this solution is also O(1) since it uses a constant amount of extra space, regardless of the size of the input. The method only involves a few integer variables and does not allocate additional memory based on the input size.