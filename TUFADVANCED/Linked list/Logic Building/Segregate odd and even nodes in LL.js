// Segregate odd and even nodes in LL
// 100
// Medium
// Companies
// Hint
// IFQ
// Given the head of a singly linked list. Group all the nodes with odd indices followed by all the nodes with even indices and return the reordered list.



// Consider the 1st node to have index 1 and so on. The relative order of the elements inside the odd and even group must remain the same as the given input.


// Examples:
// Input: head -> 1 -> 2 -> 3 -> 4 -> 5

// Output: head -> 1 -> 3 -> 5 -> 2 -> 4

// Explanation: The nodes with odd indices are 1, 3, 5 and the ones with even indices are 2, 4.

// Input: head -> 4 -> 3 -> 2 -> 1

// Output: head -> 4 -> 2 -> 3 -> 1

// Explanation: The nodes with odd indices are 4, 2 and the ones with even indices are 3, 1.

// Input: head -> 1

// Output:
// head
// head -> 0 -> 1
// head -> 1 -> 0
// head -> 1

// Submit
// Constraints:
// 0 <= number of nodes in the Linked List <= 105
// 0 <= ListNode.val <= 104

// Hint 1
// A brute-force approach would require scanning the list, separating odd/even indices into two lists, and merging them back. However, this results in O(n) space, which is inefficient.

// Hint 2
// Maintain Two Pointers, odd_head for odd-indexed nodes. even_head for even-indexed nodes. odd pointer moves by odd.next = even.next. even pointer moves by even.next = odd.next. Merge Both Groups, Once traversal ends, link the last odd node to even_he

https://static.takeuforward.org/premium/Linked-List/Logic%20Building/Segregate%20odd%20and%20even%20nodes%20in%20LL/b1.png-RmdDrS7w
https://static.takeuforward.org/premium/Linked-List/Logic%20Building/Segregate%20odd%20and%20even%20nodes%20in%20LL/b2.png-CiqvKI2E


// Definition of singly linked list
class ListNode {
    constructor(val = 0, next = null) {
        this.val = val;
        this.next = next;
    }
}

class Solution {
    // Function to segregate odd and even indices nodes
    oddEvenList(head) {
        // Check if list is empty or has only one node
        if (head === null || head.next === null)
            return head;

        // To store values
        const array = [];
        let temp = head;

        /*Traverse the list, skipping one node , 
        and store values in the vector*/
        while (temp !== null && temp.next !== null) {
            array.push(temp.val);
            temp = temp.next.next;
        }

        /*If there's an even number 
        of nodes, add the value
         of the last node*/
        if (temp !== null)
            array.push(temp.val);

        // Reset temp 
        temp = head.next;

        /*Traverse the list again, skipping one node ,
         and store values 
        in the vector*/
        while (temp !== null && temp.next !== null) {
            array.push(temp.val);
            temp = temp.next.next;
        }

       /* If there's an odd number
        of nodes, add the 
        value of the last node*/
        if (temp !== null)
            array.push(temp.val);

        // Reset temp 
        temp = head;
        let i = 0;

        // Update node values 
        while (temp !== null) {
            temp.val = array[i];
            temp = temp.next;
            i++;
        }

        return head;
    }
}

// Function to print the linked list
function printLL(head) {
    while (head !== null) {
        process.stdout.write(head.val + " ");
        head = head.next;
    }
    console.log();
}

// Main function
// Create a linked list with given values
const arr = [1, 3, 4, 2, 5, 6];
let head = new ListNode(arr[0]);
head.next = new ListNode(arr[1]);
head.next.next = new ListNode(arr[2]);
head.next.next.next = new ListNode(arr[3]);
head.next.next.next.next = new ListNode(arr[4]);
head.next.next.next.next.next = new ListNode(arr[5]);

// Rearrange the list and print it
const solution = new Solution();
head = solution.oddEvenList(head);
printLL(head);
