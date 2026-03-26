// Merge two Sorted Lists
// 100
// Hard
// Companies
// Hint
// IFQ
// Given the heads of two linked lists, list1 and list2, where each linked list has its elements sorted in non-decreasing order, merge them into a single sorted linked list and return the head of the merged linked list.


// Examples:
// Input: list1 = head -> 2 -> 4 -> 7 -> 9, list2 = head -> 1 -> 2 -> 5 -> 6

// Output: head -> 1 -> 2 -> 2 -> 4 -> 5 -> 6 ->7 -> 9

// Explanation: head -> 1 -> 2 -> 2 -> 4 -> 5 -> 6 ->7 -> 9, the underlined nodes come from list2, the others come from list1.

// Input: list1 = head -> 1 -> 2 -> 3 -> 4, list2 = head -> 5 -> 6 -> 10

// Output: head -> 1 -> 2 -> 3 -> 4 -> 5 -> 6 -> 10

// Explanation: head -> 1 -> 2 -> 3 -> 4 -> 5 -> 6 -> 10, the underlined nodes come from list2, the others come from list1.

// Input: list1 = head -> 0 -> 2, list2 = head -> 1 -> 3 -> 5 -> 6

// Output:
// head -> 0 -> 1 -> 2 -> 3 -> 5 -> 6
// head -> 1 -> 2 -> 3 -> 5 -> 6 -> 0
// head -> 0 -> 1 -> 2 -> 3 -> 6 -> 5
// 0 -> 1 -> 2 -> 3 -> 5 -> 6

// Submit
// Constraints:
// 0 <= number of nodes in list1, list2 <= 5 * 104
// -104 <= ListNode.val <= 104
// list1 and list2 are sorted in non-decreasing order.

// Similar Problems

// Hint 1
// A brute-force approach would: Extract all nodes into an array (O(n + m) space). Sort the array (O((n + m) log(n + m)) time). Reconstruct the linked list (O(n + m) time).

// Hint 2
// Use two pointers (p1 for list1 and p2 for list2). Compare nodes and attach the smaller one to the result list. Advance the pointer of the list from which the node was taken. Once one list is exhausted, attach the remaining nodes from the other list.
https://static.takeuforward.org/premium/Linked-List/FAQs%20Hard/Merge%20Sorted%20Lists/1.png-bB4rKqPe
https://static.takeuforward.org/premium/Linked-List/FAQs%20Hard/Merge%20Sorted%20Lists/2.png-fV5duuPc
https://static.takeuforward.org/premium/Linked-List/FAQs%20Hard/Merge%20Sorted%20Lists/3.png-SHbM7_eO



// Definition of singly linked list
class ListNode {
    constructor(val = 0, next = null) {
        this.val = val;
        this.next = next;
    }
}

class Solution {
    // Function to merge two sorted linked lists
    mergeTwoLists(list1, list2) {
        let arr = [];
        let temp1 = list1;
        let temp2 = list2;

        
        // Add elements from list1 to the vector
        while (temp1) {
            arr.push(temp1.val);
            // Move to the next node in list1
            temp1 = temp1.next;
        }

        // Add elements from list2 to the vector
        while (temp2) {
            arr.push(temp2.val);
            // Move to the next node in list2
            temp2 = temp2.next;
        }

        // Sorting the vector in ascending order
        arr.sort((a, b) => a - b);

        // Sorted vector to linked list
        let dummyNode = new ListNode(-1);
        let temp = dummyNode;
        for (let i = 0; i < arr.length; i++) {
            temp.next = new ListNode(arr[i]);
            temp = temp.next;
        }

        // Return the head of 
        // merged sorted linked list
        return dummyNode.next;
    }
}

// Function to print the linked list
function printLinkedList(head) {
    let temp = head;
    while (temp) {
        // Print the data of the current node
        process.stdout.write(temp.val + " ");
        // Move to the next node
        temp = temp.next;
    }
    console.log();
}

let list1 = new ListNode(1);
list1.next = new ListNode(3);
list1.next.next = new ListNode(5);

let list2 = new ListNode(2);
list2.next = new ListNode(4);
list2.next.next = new ListNode(6);

console.log("First sorted linked list: ");
printLinkedList(list1);

console.log("Second sorted linked list: ");
printLinkedList(list2);

let solution = new Solution();
let mergedList = solution.mergeTwoLists(list1, list2);

console.log("Merged sorted linked list: ");
printLinkedList(mergedList);
