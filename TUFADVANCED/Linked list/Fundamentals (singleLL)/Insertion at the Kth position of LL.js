// Insertion at the Kth position of LL
// 100
// Easy
// Companies
// Hint
// IFQ
// Given the head of a singly linked list and two integers X and K, insert a node with value X as the kth node of the linked list and return the head of the modified list.


// Examples:
// Input: head -> 1 -> 2 -> 3, X = 5, K = 2

// Output: head -> 1 -> 5 -> 2 -> 3

// Input: head, X = 7, K = 1

// Output: head -> 7

// Explanation: Note that the value of the head was changed.

// Input: head -> 1 -> 2, X = 15, K = 3

// Output:
// head -> 1 -> 2 -> 15
// head -> 1 -> 2 -> 3
// head -> 15 -> 1 -> 2
// head -> 3 -> 15

// Submit
// Constraints:
// n == number of nodes in the Linked List
// 0 <= n <= 1000
// 0 <= ListNode.val <= 100
// 0 <= X <= 100
// 1 <= K <= n+1

// Similar Problems

// Hint 1
// Traverse the list to find the (K−1)-th node (the node just before the desired position). Create a new node with value X.

// Hint 2
// Use a pointer to traverse the list, keeping track of the current position. Stop when you reach the (K−1)-th node or when the list ends.
https://static.takeuforward.org/premium/Beginner%20Problems/Basic%20Linked%20List/Insertion%20at%20the%20Kth%20position%20of%20LL/7-1.drawio.png-RzpzOeSV
https://static.takeuforward.org/premium/Beginner%20Problems/Basic%20Linked%20List/Insertion%20at%20the%20Kth%20position%20of%20LL/7-2.drawio.png-ymfSYc6E
https://static.takeuforward.org/premium/Beginner%20Problems/Basic%20Linked%20List/Insertion%20at%20the%20Kth%20position%20of%20LL/7-3.drawio.png-1WetaDmK
https://static.takeuforward.org/premium/Beginner%20Problems/Basic%20Linked%20List/Insertion%20at%20the%20Kth%20position%20of%20LL/7-4.drawio.png-Vm4bIlLI
https://static.takeuforward.org/premium/Beginner%20Problems/Basic%20Linked%20List/Insertion%20at%20the%20Kth%20position%20of%20LL/7-5.drawio.png-LbFItHUA
// Definition of singly linked list
class ListNode {
    constructor(val = 0, next = null) {
        this.val = val;
        this.next = next;
    }
}

// Solution class
class Solution {
    // Function to insert a new node at the kth position 
    insertAtKthPosition(head, X, K) {
        /* If the linked list is empty 
        and k is 1, insert the 
        new node as the head */
        if (head === null) {
            if (K === 1)
                return new ListNode(X);
            else
                return head;
        }

        /* If K is 1, insert the new
        node at the beginning 
        of the linked list */
        if (K === 1)
            return new ListNode(X, head);

        let cnt = 0;
        let temp = head;

        /* Traverse the linked list 
        to find the node at position k-1 */
        while (temp !== null) {
            cnt++;
            if (cnt === K - 1) {
                /* Insert the new node after the node 
                at position k-1 */
                let newNode = new ListNode(X, temp.next);
                temp.next = newNode;
                break;
            }
            temp = temp.next;
        }

        return head;
    }
}

// Helper Function to print the linked list
function printLL(head) {
    let current = head;
    while (current !== null) {
        process.stdout.write(current.val + " ");
        current = current.next;
    }
    console.log();
}

// Main function
let arr = [10, 30, 40];
let X = 20, K = 2;
let head = new ListNode(arr[0]);
head.next = new ListNode(arr[1]);
head.next.next = new ListNode(arr[2]);

// Print the original list
console.log("Original List: ");
printLL(head);

// Create a Solution object
let sol = new Solution();
head = sol.insertAtKthPosition(head, X, K);

// Print the modified linked list
console.log("List after inserting the given value at the Kth position: ");
printLL(head);