// Balanced Paranthesis
// 100
// Easy
// Companies
// Hint
// IFQ
// Given string str containing just the characters '(', ')', '{', '}', '[' and ']', check if the input string is valid and return true if the string is balanced otherwise return false.


// Examples:
// Input: str = “()[{}()]”

// Output: True

// Explanation: As every open bracket has its corresponding close bracket. Match parentheses are in correct order hence they are balanced.

// Input: str = “[()”

// Output: False

// Explanation: As ‘[‘ does not have ‘]’ hence it is not valid and will return false.

// Input: str = "{[()]}"

// Output:
// True
// False

// Submit
// Constraints:
// 1 <= str.length <= 104

// str consists of parentheses only '()[]{}'.


// Hint 1
// Use a stack to store opening brackets (, {, [.

// Hint 2
// When encountering a closing bracket ), }, ]. Check if the top of the stack is its corresponding opening bracket. If matched, pop the opening bracket. Otherwise, return false


https://static.takeuforward.org/premium/Stack%20and%20Queues/Implementation/Balanced%20Paranthesis/1.png-y_ld0R6k
https://static.takeuforward.org/premium/Stack%20and%20Queues/Implementation/Balanced%20Paranthesis/2.png-7IcirkCJ
https://static.takeuforward.org/premium/Stack%20and%20Queues/Implementation/Balanced%20Paranthesis/3.png-YdLkHlap
https://static.takeuforward.org/premium/Stack%20and%20Queues/Implementation/Balanced%20Paranthesis/4.png-EiNrjNLH
https://static.takeuforward.org/premium/Stack%20and%20Queues/Implementation/Balanced%20Paranthesis/5.png-a8vRv7uv


class Solution {
    /* Function to match the opening 
    and closing brackets */
    isMatched(open, close) {
       
        // Match
        if((open === '(' && close === ')') ||
           (open === '[' && close === ']') ||
           (open === '{' && close === '}')
        )
            return true;
            
        // Mismatch
        return false;
    }

    /* Function to check if the 
    string is valid */
    isValid(str) {
       
        // Initialize a stack
        let st = [];
        
        // Start iterating on the string
        for(let i = 0; i < str.length; i++) {
            
            // If an opening bracket is found
            if(str[i] === '(' || str[i] === '[' || 
               str[i] === '{') {
               
                // Push on top of stack
                st.push(str[i]);
            }
           
            // Else if a closing bracket is found
            else {
                // Return false if stack is empty
                if(st.length === 0) return false;
                
                // Get the top element from stack
                let ch = st[st.length - 1];
                st.pop();
                
                /* If the opening and closing brackets 
                are not matched, return false */
                if(!this.isMatched(ch, str[i])) return false;
            }
        }
        
        /* If stack is empty, the 
        string is valid, else invalid */
        return st.length === 0;
    }
}

/* Creating an instance of 
Solution class */
let sol = new Solution();

/* Function call to check if the 
string is valid */
let str = "()[{}()]";
let ans = sol.isValid(str);

if(ans)
    console.log("The given string is valid.");
else
    console.log("The given string is invalid.");





//     Complexity Analysis:
// Time Complexity: O(N) (where N is the length of the string)
// Traversing the string once takes O(N) time.

// Space Complexity: O(N)
// In the worst case (when the string contains only opening brackets), the stack will store all the characters, taking O(N) space.