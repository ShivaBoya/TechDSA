// Convert Array to DLL
// 100
// Easy
// Companies
// Hint
// IFQ
// Given an array nums, convert it into a doubly linked list and return the head of the list.


// Examples:
// Input: nums = [1, 2, 3, 4]

// Output: head -> 1 <-> 2 <-> 3 <-> 4

// Input: nums = [7, 7]

// Output: head -> 7 <-> 7

// Input: nums = [3]

// Output:
// head -> 3
// head -> 3 <-> 3
// head -> 0 <-> 3
// head -> 1 <-> 3

// Submit
// Constraints:
// n == nums.length
// 0 <= n <= 100
// 0 <= nums[i] <= 100

// Hint 1
// Create a Node structure containing val, next, and prev pointers. Initialize the head with the first element of nums[].

// Hint 2
// Iterate through nums[], creating new nodes, linking them bidirectionally (prev and next). Return the head of the doubly linked list.
https://static.takeuforward.org/premium/Beginner%20Problems/Basic%20Linked%20List/Convert%20Array%20to%20DLL/9-1.drawio.png-XyEr1vzF
https://static.takeuforward.org/premium/Beginner%20Problems/Basic%20Linked%20List/Convert%20Array%20to%20DLL/9-2.drawio.png-WkvFRGa2
https://static.takeuforward.org/premium/Beginner%20Problems/Basic%20Linked%20List/Convert%20Array%20to%20DLL/9-3.drawio.png-OWxF_7vh
https://static.takeuforward.org/premium/Beginner%20Problems/Basic%20Linked%20List/Convert%20Array%20to%20DLL/9-4.drawio.png-U7MN0OdH
https://static.takeuforward.org/premium/Beginner%20Problems/Basic%20Linked%20List/Convert%20Array%20to%20DLL/9-5.drawio.png-8dL_dV-E
https://static.takeuforward.org/premium/Beginner%20Problems/Basic%20Linked%20List/Convert%20Array%20to%20DLL/9-6.drawio.png-DQeazvfC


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
    // Function to convert an array to a doubly linked list
    arrayToLinkedList(nums) {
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
}

// Helper function to print the linked list
function printLL(head) {
    while (head !== null) {
        process.stdout.write(head.val + " ");
        head = head.next;
    }
    console.log();
}

const main = () => {
    let nums = [1, 2, 3, 4, 5];

    // Create an instance of Solution class
    let sol = new Solution();

    // Function call to convert an array to a doubly linked list
    let head = sol.arrayToLinkedList(nums);

    // Print the doubly linked list
    console.log("The doubly linked list is: ");
    printLL(head);
}

main();