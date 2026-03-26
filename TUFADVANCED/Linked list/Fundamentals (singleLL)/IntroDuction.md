Imagine a train with a series of carriages connected together. Each carriage can be added or removed independently without disturbing the others. This is similar to a linked list, where each element (carriage) points to the next, allowing for flexible addition and removal.
In contrast, think of an array as a train where all carriages are welded together. Adding or removing a carriage in the middle would require shifting all the subsequent carriages, making the process laborious and inefficient.
So, if you frequently need to add or remove carriages (elements) in your application, a linked list is like having a train with detachable carriages, providing greater flexibility and efficiency.
What is a Linked List ?
A linked list is a linear data structure resembling a chain, where each node is connected to the next, and each node represents an individual element. Unlike arrays, the elements in a linked list are not stored in contiguous memory locations.
In arrays, adding a new element requires the next memory location to be empty, which cannot always be guaranteed. Therefore, expanding an array beyond its initial size can be challenging and inefficient. This limitation is not present in linked lists, which can dynamically grow and shrink as needed.



A linked list is a data structure containing two crucial pieces of information, the first being the data and the other being the pointer to the next element. The ‘head’ is the first node, and the ‘tail’ is the last node in a linked list.

Why Linked List over arrays ?
Unlike arrays, the size of the Linked List can be decreased or increased at any location and at any point of time efficiently.
Difference Between Struct and Class in Linked Lists
Aspect	Struct	Class
Definition	A struct is a user-defined data type that groups together different data types to form a single unit. It is primarily used for simple data structures.	A class is a blueprint for creating objects, providing more advanced features such as inheritance, encapsulation, and polymorphism.
Access Control	By default, all members of a struct are public.	By default, all members of a class are private.
Usage in Linked Lists	Often used for defining the nodes in a simple linked list where each node typically contains data and a pointer to the next node.	Used for defining more complex linked list structures that require encapsulation and additional functionality, such as methods for insertion, deletion, and traversal.
Memory Management	Typically used in simpler scenarios with straightforward memory management, often using stack allocation.	More suitable for dynamic memory management using heap allocation, allowing for more control over the lifecycle of linked list nodes.
Example	
struct Node {
    int data;
    Node* next;
};
             


 class Node {
    constructor(data, next = null) {
        this.data = data;
        this.next = next;
    }
}

function main() {
    const arr = [2, 5, 8, 7];

    /* 
     * Assigning values to 
     * the nodes 
     */
    const y1 = new Node(arr[0]);
    const y2 = new Node(arr[1]);
    const y3 = new Node(arr[2]);
    const y4 = new Node(arr[3]);

    /* 
     * Linking of 
     * Nodes 
     */
    y1.next = y2;
    y2.next = y3;
    y3.next = y4;

    /* 
     * Printing Nodes with their 
     * values and data 
     */
    printNode(y1);
    printNode(y2);
    printNode(y3);
    printNode(y4);
}

function printNode(node) {
    console.log(`Node data: ${node.data}, Next node: ${node.next ? node.next.data : null}`);
}

main();


Difference Between Node and Node*
In C++, the terms Node and Node* are related but refer to different concepts:

Node:
This represents a variable of type Node.
It is an instance of the Node structure or class.
When you declare a variable as Node, it directly holds the data and any member variables defined in the Node structure or class.
Example: Node node1; creates a Node object named node1.
Node*:
This represents a pointer to a Node type.
It does not hold the actual data but rather the memory address where a Node object is stored.
Using a pointer allows for dynamic memory allocation, meaning you can create and manage nodes at runtime using the new operator.
Example: Node* nodePtr = new Node(); creates a pointer to a dynamically allocated Node object.
Memory Space
Let's consider storing integers. A key difference between arrays and linked lists is their memory usage. For arrays, each integer takes up 4 bytes of memory. In contrast, linked lists store both data and a pointer in each node, so the memory usage depends on the system configuration.


Therefore, on a 64-bit system, linked lists use more memory compared to a 32-bit system.

Applications of Linked Lists:
Creating Data Structures: Linked lists serve as the foundation for building other dynamic data structures, such as stacks and queues.
Dynamic Memory Allocation: Dynamic memory allocation relies on linked lists to manage and allocate memory blocks efficiently.
Web Browser: Web browsers use linked lists to manage the history of visited pages.
Types of Linked List
Singly Linked Lists: In a singly linked list, each node points to the next node in the sequence. Traversal is straightforward but limited to moving in one direction, from the head to the tail.


Doubly Linked Lists: In this type, each node points to both the next node and the previous node, allowing for bidirectional connectivity.


Circular Linked Lists: In a circular linked list, the last node points back to the head node, forming a closed loop.
Difference Between Node and Node*
In C++, the terms Node and Node* are related but refer to different concepts:

Node:
This represents a variable of type Node.
It is an instance of the Node structure or class.
When you declare a variable as Node, it directly holds the data and any member variables defined in the Node structure or class.
Example: Node node1; creates a Node object named node1.
Node*:
This represents a pointer to a Node type.
It does not hold the actual data but rather the memory address where a Node object is stored.
Using a pointer allows for dynamic memory allocation, meaning you can create and manage nodes at runtime using the new operator.
Example: Node* nodePtr = new Node(); creates a pointer to a dynamically allocated Node object.
Memory Space
Let's consider storing integers. A key difference between arrays and linked lists is their memory usage. For arrays, each integer takes up 4 bytes of memory. In contrast, linked lists store both data and a pointer in each node, so the memory usage depends on the system configuration.


Therefore, on a 64-bit system, linked lists use more memory compared to a 32-bit system.

Applications of Linked Lists:
Creating Data Structures: Linked lists serve as the foundation for building other dynamic data structures, such as stacks and queues.
Dynamic Memory Allocation: Dynamic memory allocation relies on linked lists to manage and allocate memory blocks efficiently.
Web Browser: Web browsers use linked lists to manage the history of visited pages.
Types of Linked List
Singly Linked Lists: In a singly linked list, each node points to the next node in the sequence. Traversal is straightforward but limited to moving in one direction, from the head to the tail.


Doubly Linked Lists: In this type, each node points to both the next node and the previous node, allowing for bidirectional connectivity.


Circular Linked Lists: In a circular linked list, the last node points back to the head node, forming a closed loop.

Difference Between Node and Node*
In C++, the terms Node and Node* are related but refer to different concepts:

Node:
This represents a variable of type Node.
It is an instance of the Node structure or class.
When you declare a variable as Node, it directly holds the data and any member variables defined in the Node structure or class.
Example: Node node1; creates a Node object named node1.
Node*:
This represents a pointer to a Node type.
It does not hold the actual data but rather the memory address where a Node object is stored.
Using a pointer allows for dynamic memory allocation, meaning you can create and manage nodes at runtime using the new operator.
Example: Node* nodePtr = new Node(); creates a pointer to a dynamically allocated Node object.
Memory Space
Let's consider storing integers. A key difference between arrays and linked lists is their memory usage. For arrays, each integer takes up 4 bytes of memory. In contrast, linked lists store both data and a pointer in each node, so the memory usage depends on the system configuration.


Therefore, on a 64-bit system, linked lists use more memory compared to a 32-bit system.

Applications of Linked Lists:
Creating Data Structures: Linked lists serve as the foundation for building other dynamic data structures, such as stacks and queues.
Dynamic Memory Allocation: Dynamic memory allocation relies on linked lists to manage and allocate memory blocks efficiently.
Web Browser: Web browsers use linked lists to manage the history of visited pages.
Types of Linked List
Singly Linked Lists: In a singly linked list, each node points to the next node in the sequence. Traversal is straightforward but limited to moving in one direction, from the head to the tail.


Doubly Linked Lists: In this type, each node points to both the next node and the previous node, allowing for bidirectional connectivity.


Circular Linked Lists: In a circular linked list, the last node points back to the head node, forming a closed loop.





class Node {
    constructor(data) {
        this.data = data;
        this.next = null;
    }
}

// Function to convert an array to a linked list
function arrayToLinkedList(arr) {
    const size = arr.length;
    if (size === 0) return null;

    // Create head of the linked list
    let head = new Node(arr[0]);
    let current = head;

    /* Iterate through the array 
    and create linked list nodes */
    for (let i = 1; i < size; i++) {
        current.next = new Node(arr[i]);
        current = current.next;
    }

    return head;
}

// Function to print the linked list
function printLinkedList(head) {
    let current = head;
    while (current !== null) {
        process.stdout.write(current.data + " -> ");
        current = current.next;
    }
    console.log("null");
}

const arr = [1, 2, 3, 4, 5];

// Convert array to linked list
const head = arrayToLinkedList(arr);

// Print the linked list
printLinkedList(head);
