// Length of loop in LL
// 100
// Medium
// Companies
// Hint
// IFQ
// Given the head of a singly linked list, find the length of the loop in the linked list if it exists. Return the length of the loop if it exists; otherwise, return 0.



// A loop exists in a linked list if some node in the list can be reached again by continuously following the next pointer. Internally, pos is used to denote the index (0-based) of the node from where the loop starts.



// Note that pos is not passed as a parameter.


// Examples:

// https://static.takeuforward.org/content/ProblemSetter-50ZbpwmN
// Input: head -> 1 -> 2 -> 3 -> 4 -> 5, pos = 1

// Output: 4

// Explanation: 2 -> 3 -> 4 -> 5 - >2, length of loop = 4.
// https://static.takeuforward.org/content/ProblemSetter-XbyBOQuP


// Input: head -> 1 -> 3 -> 7 -> 4, pos = -1

// Output: 0

// Explanation: No loop is present in the linked list.

// https://static.takeuforward.org/content/ProblemSetter-aHulwXCv



// Input: head -> 6 -> 3 -> 7, pos = 0

// Output:
// 6
// 2
// 0
// 3

// Submit
// Constraints:
// 0 <= number of nodes in the cycle <= 105
// 0 <= ListNode.val <= 104
// pos is -1 or a valid index in the linked list

// Similar Problems

// Hint 1
// A brute-force approach uses a HashSet (O(n) space) to track visited nodes. However, a more efficient O(1) space solution exists using Floyd’s Cycle Detection Algorithm.

// Hint 2
// Use Two Pointers (slow and fast) to detect a cycle. If they meet inside the cycle, initialize a counter and traverse the loop to count its length.

https://static.takeuforward.org/premium/Linked-List/FAQs%20Medium/Length%20of%20loop%20in%20LL/1.png-qYb3aNSX
https://static.takeuforward.org/premium/Linked-List/FAQs%20Medium/Length%20of%20loop%20in%20LL/2.png-lg-MHp75
https://static.takeuforward.org/premium/Linked-List/FAQs%20Medium/Length%20of%20loop%20in%20LL/3.png-Lq_Qh53p
https://static.takeuforward.org/premium/Linked-List/FAQs%20Medium/Length%20of%20loop%20in%20LL/4.png-WW9Wp1OV
https://static.takeuforward.org/premium/Linked-List/FAQs%20Medium/Length%20of%20loop%20in%20LL/5.png-d6KKB_hP



// Definition of singly linked list:
class ListNode {
    constructor(val = 0, next = null) {
        this.val = val;
        this.next = next;
    }
}

class Solution {
    // Function to find length
    findLengthOfLoop(head) {
        // Map to store visited nodes and their timer values
        const visitedNodes = new Map();

        // Initialize pointer to traverse the linked list
        let temp = head;

        // Initialize timer 
        // to track visited nodes
        let timer = 0;

        // Traverse the linked list 
        // till temp reaches null
        while (temp !== null) {
            // If revisiting a node return 
            // difference of timer values
            if (visitedNodes.has(temp)) {
                // Calculate the length of the loop
                const loopLength = timer - visitedNodes.get(temp);

                // Return length of loop
                return loopLength;
            }
            /* Store the current node 
            and its timer value in 
            the Map */
            visitedNodes.set(temp, timer);

            // Move to the next node
            temp = temp.next;

            // Increment the timer
            timer++;
        }

        /** If traversal is completed 
         * and we reach the end 
         * of the list (null)
         * means there is no loop */
        return 0;
    }
}

// Sample linked list with a loop
const head = new ListNode(1);
const second = new ListNode(2);
const third = new ListNode(3);
const fourth = new ListNode(4);
const fifth = new ListNode(5);

// Create a loop from fifth to second
head.next = second;
second.next = third;
third.next = fourth;
fourth.next = fifth;
fifth.next = second;

const solution = new Solution();
const loopLength = solution.findLengthOfLoop(head);
if (loopLength > 0) {
    console.log("Length of the loop:", loopLength);
} else {
    console.log("No loop found in the linked list.");
}
