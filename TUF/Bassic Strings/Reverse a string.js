// Reverse a String II
// 100
// Easy
// Companies
// Given a string, the task is to reverse it. The string is represented by an array of characters s. Perform the reversal in place with O(1) extra memory.



// Note: no need to return anything, modify the given list.


// Examples:
// Input : s = ["h", "e" ,"l" ,"l" ,"o"]

// Output : ["o", "l", "l", "e", "h"]

// Explanation : The given string is s = "hello" and after reversing it becomes s = "olleh".

// Input : s = ["b", "y" ,"e" ]

// Output : ["e", "y", "b"]

// Explanation : The given string is s = "bye" and after reversing it becomes s = "eyb".
class Solution {
    // Function to reverse a string
    reverseString(s) {
        const stack = [];

        // Push characters onto the stack
        for (let c of s) {
            stack.push(c);
        }

        // Pop characters from the stack to reverse the string
        for (let i = 0; i < s.length; ++i) {
            s[i] = stack.pop();
        }

        return;
    }
}

// Main function
const main = () => {
    const str = ['h', 'e', 'l', 'l', 'o'];

    // Creating an instance of Solution class
    const sol = new Solution();

    // Function call to reverse the string
    sol.reverseString(str);

    console.log(str.join(""));
};

main();
