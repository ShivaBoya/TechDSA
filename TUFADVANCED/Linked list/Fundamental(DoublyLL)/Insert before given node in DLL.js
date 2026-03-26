// Insert before given node in DLL
// 100
// Easy
// Companies
// Hint
// IFQ
// Given a node's reference within a doubly linked list and an integer X, insert a node with value X before the given node in the linked list while preserving the list's integrity.



// You will only be given the node's reference, not the head of the list. It is guaranteed that the given node will not be the head of the list.


// Examples:
// Input: head -> 1 <-> 2 <-> 6, node = 2, X = 7

// Output: head -> 1 <-> 7 <-> 2 <-> 6

// Explanation: Note that the head was not given to the function.

// Input: head -> 7 <-> 5 <-> 5, node = 5 (node 3), X = 10

// Output: head -> 7 <-> 5 <-> 10 <-> 5

// Explanation: The last node with value 5 was referenced, thus the new node was added before the last node.

// Input: head -> 7 <-> 6 <-> 5, node = 5, X = 10

// Output:
// head -> 7 <-> 6 <-> 5 <-> 10
// head -> 7 <-> 6 <-> 5 <-> 5
// head -> 7 <-> 6 <-> 10
// head -> 7 <-> 6 <-> 10 <-> 5

// Submit
// Constraints:
// n == Number of nodes in the Linked List
// 2 <= n <= 100
// 0 <= ListNode.val <= 100
// 0 <= X <= 100
// It is guaranteed the given node will be a part of a doubly linked list and will not be its head.

// Similar Problems

// Hint 1
// Create a new node with value X. Find the previous node (prev_node) of given_node using given_node->prev.

// Hint 2
// Update the pointers: prev_node->next = new_node new_node->prev = prev_node new_node->next = given_node given_node->prev = new_node
https://static.takeuforward.org/premium/Beginner%20Problems/Basic%20Linked%20List/Insert%20before%20given%20node%20in%20DLL/17-1.drawio.png-rEs0kolo
https://static.takeuforward.org/premium/Beginner%20Problems/Basic%20Linked%20List/Insert%20before%20given%20node%20in%20DLL/17-2.drawio.png-EAqlVdgJ
https://static.takeuforward.org/premium/Beginner%20Problems/Basic%20Linked%20List/Insert%20before%20given%20node%20in%20DLL/17-4.drawio.png-LBGJw7cM
https://static.takeuforward.org/premium/Beginner%20Problems/Basic%20Linked%20List/Insert%20before%20given%20node%20in%20DLL/17-5.drawio.png-HliYWLC3




// Definition of doubly linked list
class ListNode {
    constructor(data1 = 0, next1 = null, prev1 = null) {
        this.val = data1;
        this.next = next1;
        this.prev = prev1;
    }
}

// Solution class
class Solution {
    /* Function to insert a new node before
    given node in a doubly linked list */
    insertBeforeGivenNode(node, X) {
        // Get node before the given node
        let prev = node.prev;

        // Create new node
        let newNode = new ListNode(X, node, prev);

        // Connect newNode
        prev.next = newNode;
        node.prev = newNode;

        // void function to just update
        return;
    }
}

// Helper Function to convert an array to a doubly linked list
function arrayToLinkedList(nums) {
    // If array is empty, return null
    if (nums.length === 0) return null;

    // Create head node with first element of the array
    let head = new ListNode(nums[0]);
    // Initialize 'prev' to the head node
    let prev = head;

    for (let i = 1; i < nums.length; i++) {
        // Create a new node
        let temp = new ListNode(nums[i], null, prev);
        // Update 'next' pointer
        prev.next = temp;
        // Move 'prev' to newly created node
        prev = temp;
    }

    // Return head
    return head;
}

// Helper Function to print the linked list
function printLL(head) {
    while (head !== null) {
        process.stdout.write(head.val + " ");
        head = head.next;
    }
    console.log();
}

const main = () => {
    const nums = [1, 2, 4, 5];

    // Creating the doubly linked list from given array
    let head = arrayToLinkedList(nums);

    // Node before which the new node must be inserted
    let node = head.next.next;

    // Print the Original list
    console.log("Original List: ");
    printLL(head);

    // Create an instance of Solution class
    let sol = new Solution();

    /* Function call to insert a new node before
    given node in a doubly linked list */
    sol.insertBeforeGivenNode(node, 3);

    // Print the Modified list
    console.log("Modified list: ");
    printLL(head);
}

main();