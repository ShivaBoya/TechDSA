// Delete Kth Element of DLL
// 100
// Easy
// Companies
// Hint
// IFQ
// Given the head of a doubly linked list and an integer k, remove the node at the kth position of the linked list and return the head of the modified list.


// Examples:
// Input: head -> 2 <-> 5 <-> 7 <-> 9, k = 2

// Output: head -> 2 <-> 7 <-> 9

// Explanation: The node with value 5 was removed.

// Input: head -> 2 <-> 5 <-> 7, k = 1

// Output: head -> 5 <-> 7

// Explanation: The node with value 2 was removed, note that the head was modified.

// Input: head -> 2 <-> 5 <-> 7, k = 3

// Output:
// head -> 5 <-> 7
// head -> 2 <-> 5
// head
// head -> 2 <-> 7

// Submit
// Constraints:
// n == Number of nodes in the linked list
// 1 <= n <= 100
// 0 <= ListNode.val <= 100
// 1 <= k <= n

// Similar Problems

// Hint 1
// If k=1: Update the head pointer to head.next to remove the head node. For k>1: Traverse the list to find the (k−1)-th node (node preceding the target node).

// Hint 2
// Use a pointer to traverse the list and keep a count of the current position. Stop when the pointer reaches the (k−1)-th node, i.e., just before the node to be deleted.

https://static.takeuforward.org/premium/Beginner%20Problems/Basic%20Linked%20List/Delete%20Kth%20Element%20of%20DLL/12-1.drawio.png-4QxFqNml
https://static.takeuforward.org/premium/Beginner%20Problems/Basic%20Linked%20List/Delete%20Kth%20Element%20of%20DLL/12-2.drawio.png-d-R8jKZR
https://static.takeuforward.org/premium/Beginner%20Problems/Basic%20Linked%20List/Delete%20Kth%20Element%20of%20DLL/12-3.drawio.png-jS3mWACs
https://static.takeuforward.org/premium/Beginner%20Problems/Basic%20Linked%20List/Delete%20Kth%20Element%20of%20DLL/12-4.drawio.png-FvjnqCBj
https://static.takeuforward.org/premium/Beginner%20Problems/Basic%20Linked%20List/Delete%20Kth%20Element%20of%20DLL/12-5.drawio.png-il-7uPtL
https://static.takeuforward.org/premium/Beginner%20Problems/Basic%20Linked%20List/Delete%20Kth%20Element%20of%20DLL/12-6.drawio.png-4knCci40
https://static.takeuforward.org/premium/Beginner%20Problems/Basic%20Linked%20List/Delete%20Kth%20Element%20of%20DLL/12-7.drawio.png-qTH5ubcO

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
    // Function to remove the Kth element
    deleteKthElement(head, k) {
        // If the list is empty, return null
        if (head === null) 
            return null;
    
        let count = 0;
        let kNode = head;

        // Traverse the list
        while (kNode !== null) {
            count++;
            if (count === k) break;
            kNode = kNode.next;
        }

        // If k is larger than the list size
        if (kNode === null) return head; 
        
        // Update the pointers
        let prev = kNode.prev;
        let front = kNode.next;

        // If node to be deleted is the only node in the list
        if (prev === null && front === null) {
            return null;
        }
        
        // If node to be deleted is head of the list
        else if (prev === null) {
            head = front;
            front.prev = null;
        }
        
        // If node to be deleted is tail of the list
        else if (front === null) {
            prev.next = null;
        }
        
        // If node to be deleted is in the middle of the list
        else {
            prev.next = front;
            front.prev = prev;
        }

        // Return modified list head
        return head;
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
    const nums = [1, 2, 3, 4, 5];
    const k = 2;

    // Creating the doubly linked list from given array
    let head = arrayToLinkedList(nums);

    // Print the Original list
    console.log("Original List: ");
    printLL(head);

    // Create an instance of Solution class
    let sol = new Solution();

    // Function call to delete the kth Node of the doubly linked list
    head = sol.deleteKthElement(head, k);

    // Print the Modified list
    console.log("Modified list: ");
    printLL(head);
}

main();