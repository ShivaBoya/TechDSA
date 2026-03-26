// Find the starting point in LL
// 100
// Medium
// Companies
// Hint
// IFQ
// Given the head of a singly linked list, the task is to find the starting point of a loop in the linked list if it exists. Return the starting node if a loop exists; otherwise, return null.



// A loop exists in a linked list if some node in the list can be reached again by continuously following the next pointer. Internally, pos denotes the index (0-based) of the node from where the loop starts.



// Note that pos is not passed as a parameter.


// Examples:
// https://static.takeuforward.org/content/ProblemSetter-9CeYMulT

// Input: head -> 1 -> 2 -> 3 -> 4 -> 5, pos = 1

// Output(value of the returned node is displayed): 2

// Expla﻿nation: The tail of the linked list connects to the node at 1st index.
// https://static.takeuforward.org/content/ProblemSetter-VIieMjlM


// Input: head -> 1 -> 3 -> 7 -> 4, pos = -1

// Output(value of the returned node is displayed): null

// Explanation: No loop is present in the linked list.
// https://static.takeuforward.org/content/ProblemSetter-LPDAd2hu


// Input: head -> 6 -> 3 -> 7, pos = 0

// Output:
// null
// 6
// 0
// 7

// Submit
// Constraints:
// 0 <= number of nodes in the cycle <= 105
// 0 <= ListNode.val <= 104
// pos is -1 or a valid index in the linked list

// Similar Problems

// Hint 1
// A brute-force approach uses a HashSet (O(n) space) to track visited nodes. However, a more efficient O(1) space solution exists using Floyd’s Cycle Detection Algorithm.

// Hint 2
// Use Two Pointers (slow and fast) to detect a cycle. If they meet inside the cycle, reset slow to head and move both pointers one step at a time. The meeting point is the cycle’s start node.

https://static.takeuforward.org/premium/Linked-List/FAQs%20Medium/Detect%20a%20loop%20in%20LL/1.png-trpUET5G
https://static.takeuforward.org/premium/Linked-List/FAQs%20Medium/Detect%20a%20loop%20in%20LL/2.png-I9A1ebnq
https://static.takeuforward.org/premium/Linked-List/FAQs%20Medium/Detect%20a%20loop%20in%20LL/3.png-9fiw9snM
https://static.takeuforward.org/premium/Linked-List/FAQs%20Medium/Detect%20a%20loop%20in%20LL/4.png-Qcq3AiGb

https://static.takeuforward.org/premium/Linked-List/FAQs%20Medium/Detect%20a%20loop%20in%20LL/5.png-ze2mQtDB
https://static.takeuforward.org/premium/Linked-List/FAQs%20Medium/Detect%20a%20loop%20in%20LL/6.png-haUHs4re
/*Definition of singly linked list:
class ListNode {
    constructor(val = 0, next = null) {
        this.val = val;
        this.next = next;
    }
}
*/

class Solution {
    findStartingPoint(head) {
        // Use temp to traverse the linked list
        let temp = head;

        // Map to store all visited nodes
        const visited = new Map();

        // Traverse the list using temp
        while (temp !== null) {
            // Check if temp has been encountered again
            if (visited.has(temp)) {
                // A loop is detected hence return temp
                return temp;
            }
            // Store temp as visited
            visited.set(temp, true);
            // Move to the next node
            temp = temp.next;
        }

        // If no loop is detected, return null
        return null;
    }
}

// Create a sample linked list with a loop
let node1 = new ListNode(1);
let node2 = new ListNode(2);
node1.next = node2;
let node3 = new ListNode(3);
node2.next = node3;
let node4 = new ListNode(4);
node3.next = node4;
let node5 = new ListNode(5);
node4.next = node5;

// Make a loop from node5 to node2
node5.next = node2;

// Set the head of the linked list
let head = node1;

// Create an instance of the Solution class
const solution = new Solution();

// Detect the loop in the linked list
let loopStartNode = solution.findStartingPoint(head);

if (loopStartNode) {
    console.log("Loop detected. Starting node of the loop is:", loopStartNode.val);
} else {
    console.log("No loop detected in the linked list.");
}
