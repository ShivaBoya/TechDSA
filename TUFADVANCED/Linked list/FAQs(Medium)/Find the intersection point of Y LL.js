// Find the intersection point of Y LL
// 100
// Medium
// Companies
// Hint
// IFQ
// Given the heads of two linked lists A and B, containing positive integers. Find the node at which the two linked lists intersect. If they do intersect, return the node at which the intersection begins, otherwise return null.



// The Linked List will not contain any cycles. The linked lists must retain their original structure, given as per the input, after the function returns.



// Note: for custom input, the following parameters are required(your program is not provided with these parameters):

// intersectVal - The value of the node where the intersection occurs. This is -1 if there is no intersected node.
// skipA - The number of nodes to skip ahead in listA (starting from the head) to get to the intersected node(-1 if no intersection).
// skipB - The number of nodes to skip ahead in listB (starting from the head) to get to the intersected node(-1 if no intersection).
// listA - The first linked list.
// listB - The second linked list.

// Examples:
// Input: listA: intersectVal = 4, skipA = 3, skipB = 2, head -> 1 -> 2 -> 3 -> 4 -> 5, listB: head -> 7 -> 8 -> 4 -> 5

// Output(value at returned node is displayed): 4

// Explanation: The two lists have nodes with values 4 and 5 as their tails.

// Input: listA: intersectVal = -1, skipA = -1, skipB = -1, head -> 1 -> 2 -> 3, listB: head -> 8 -> 9

// Output(value at returned node is displayed): null

// Explanation: The two lists do not intersect.

// Input: listA: intersectVal = 4, skipA = 0, skipB = 0, head -> 4 -> 5 -> 6, listB: head -> 4 -> 5 -> 6

// Output:
// head
// 5
// null
// 4

// Submit
// Constraints:
// m == number of nodes in listA.
// n == number of nodes in listB.
// 1 <= m, n <= 5 * 104
// 1 <= ListNode.val <= 104
// 0 <= skipA < m
// 0 <= skipB < n
// intersectVal, skipA, skipB is -1 if listA and listB do not intersect.
// intersectVal == listA[skipA] == listB[skipB] if listA and listB intersect.

// Similar Problems

// Hint 1
// Pointer A starts at headA, and Pointer B starts at headB. When Pointer A reaches the end of list A, move it to headB. When Pointer B reaches the end of list B, move it to headA.

// Hint 2
// If the lists intersect, the pointers will meet at the intersection. If they don’t, both will reach NULL at the same time.






// Definition of singly linked list
class ListNode {
    constructor(val = 0, next = null) {
        this.val = val;
        this.next = next;
    }
}

class Solution {
    // Function to find the intersection node of two linked lists
    getIntersectionNode(headA, headB) {
        // Create a hash set to store the nodes
        // Of the first list
        let nodesSet = new Set();

        // Traverse the first linked list
        // And add all its nodes to the set
        while (headA !== null) {
            nodesSet.add(headA);
            headA = headA.next;
        }

        // Traverse the second linked list
        // And check for intersection
        while (headB !== null) {
            // If a node from the second list is found in the set,
            // It means there is an intersection
            if (nodesSet.has(headB)) {
                return headB;
            }
            headB = headB.next;
        }

        // No intersection found, return null
        return null;
    }
}

// Utility function to insert a node at the end of the linked list
function insertNode(head, val) {
    // Create a new node with the given value
    let newNode = new ListNode(val);

    // If the list is empty, set the new node as the head
    if (head === null) {
        head = newNode;
        return head;
    }

    // Otherwise, traverse to the end of the list
    let temp = head;
    while (temp.next !== null) {
        temp = temp.next;
    }

    // Insert the new node at the end of the list
    temp.next = newNode;
    return head;
}

// Utility function to print the linked list
function printList(head) {
    // Traverse the list
    while (head.next !== null) {
        // Print the value of each node followed by an arrow
        process.stdout.write(head.val + "->");
        head = head.next;
    }
    // Print the value of the last node
    console.log(head.val);
}

// Creation of the first list
let head1 = new ListNode();
head1 = insertNode(head1, 1);
head1 = insertNode(head1, 3);
head1 = insertNode(head1, 1);
head1 = insertNode(head1, 2);
head1 = insertNode(head1, 4);

// Create an intersection
let intersection = head1.next.next.next;

// Creation of the second list
let head2 = new ListNode();
head2 = insertNode(head2, 3);
head2.next = intersection;

// Printing the lists
console.log("List1: ");
printList(head1);
console.log("List2: ");
printList(head2);

// Checking if an intersection is present
let sol = new Solution();
let answerNode = sol.getIntersectionNode(head1, head2);
if (answerNode === null) {
    console.log("No intersection");
} else {
    console.log("The intersection point is " + answerNode.val);
}
