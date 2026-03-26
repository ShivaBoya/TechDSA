// Find Middle of Linked List
// 100
// Easy
// Given the head of a singly Linked List, return the middle node of the Linked List.



// If the Linked List has an even number of nodes, return the second middle one.


// Examples:
// Input: head -> 3 -> 8 -> 7 -> 1 -> 3

// Output(value at returned node): 7

// Explanation: There are 5 nodes, so the middle node is the 3rd Node, with value 7.

// Input: head -> 2 -> 9 -> 1 -> 4 -> 0 -> 4

// Output(value at returned node): 4

// Explanation: There are 6 nodes, thus both the 3rd and 4th nodes are middle. So the 2nd middle node (4th Node) is returned with value 4.

// Input: head -> 3 -> 8 -> 1 -> 7 -> 0

// Output:
// 7
// 8
// 1
// 2

// Submit
// Constraints:
// 1 <= number of Nodes in the Linked List <= 105

// -104 <= ListNode.val <= 104






// Definition of singly linked list:
class ListNode {
    constructor(val = 0, next = null) {
        this.val = val;
        this.next = next;
    }
}

class Solution {
    // Function to get the middle node of linked list
    middleOfLinkedList(head) {
        let temp = head;
        let count = 0;
        
        // Traverse the linked list
        while (temp !== null) {
            count += 1; // Increment the count by one 
            temp = temp.next;
        }
        
        let midPosition = Math.floor(count / 2) + 1;
        
        let middleNode = head;
        for (let i = 1; i < midPosition; i++) {
            middleNode = middleNode.next;
        }
        
        return middleNode;
    }
}

// Utility Function to print the linked list
function printLinkedList(head) {
    let temp = head;
    
    // Traverse the linked list and print each node's value
    while (temp !== null) { 
        process.stdout.write(temp.val + " ");
        temp = temp.next;
    }
    console.log();
}

// Creating a simple linked list
let head = new ListNode(1);
let second = new ListNode(2);
let third = new ListNode(3);
let fourth = new ListNode(4);
let fifth = new ListNode(5);

head.next = second;
second.next = third;
third.next = fourth;
fourth.next = fifth;

// Creating an object of Solution class
let sol = new Solution();

// Function call to get the middle node of linked list 
let middleNode = sol.middleOfLinkedList(head);

printLinkedList(head);
console.log("The middle node is:", middleNode.val);
