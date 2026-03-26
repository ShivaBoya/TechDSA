// Celebrity Problem
// 100
// Hard
// Companies
// Hint
// IFQ
// A celebrity is a person who is known by everyone else at the party but does not know anyone in return. Given a square matrix M of size N x N where M[i][j] is 1 if person i knows person j, and 0 otherwise, determine if there is a celebrity at the party. Return the index of the celebrity or -1 if no such person exists.



// Note that M[i][i] is always 0.


// Examples:
// Input: M = [ [0, 1, 1, 0], [0, 0, 0, 0], [1, 1, 0, 0], [0, 1, 1, 0] ]

// Output: 1

// Explanation: Person 1 does not know anyone and is known by persons 0, 2, and 3. Therefore, person 1 is the celebrity.

// Input: M = [ [0, 1], [1, 0] ]

// Output: -1

// Explanation: Both persons know each other, so there is no celebrity.

// Input: M = [ [0, 1, 0], [0, 0, 0], [0, 1, 0] ]

// Output:
// 0
// 1
// 2
// 3

// Submit
// Constraints:
//   1 <= N <= 3000
//   0 <= M[][] <= 1

// Hint 1
// Start with two pointers, left = 0 and right = N-1. Compare M[left][right]: If M[left][right] = 1 → left knows right, so left cannot be a celebrity → move left forward. Else → right cannot be a celebrity → move right backward. At the end of this step, we have one candidate.

// Hint 2
// Check if the candidate satisfies both conditions: Row Check: M[candidate][j] should be 0 for all j ≠ candidate. (Candidate knows no one). Column Check: M[i][candidate] should be 1 for all i ≠ candidate. (Everyone knows the candidate).





//Brute

https://static.takeuforward.org/premium/Stack%20and%20Queues/FAQs/Celebrity%20Problem/1.png-eH1qe062

https://static.takeuforward.org/premium/Stack%20and%20Queues/FAQs/Celebrity%20Problem/2.png-DtVZDK8o





class Solution {
    // Function to find the index of celebrity
    celebrity(M) {
        
        // Size of given matrix
        const n = M.length;
        
        /* To store count of people who 
        know person of index i */
        let knowMe = new Array(n).fill(0);
        
        /* To store count of people who 
        the person of index i knows */
        let Iknow = new Array(n).fill(0);
        
        // Traverse on given matrix
        for (let i = 0; i < n; i++) {
            for (let j = 0; j < n; j++) {
                
                // If person i knows person j
                if (M[i][j] == 1) {
                    knowMe[j]++;
                    Iknow[i]++;
                }
            }
        }
        
        // Traverse for all persons to find the celebrity
        for (let i = 0; i < n; i++) {
            
            // Return the index of celebrity
            if (knowMe[i] == n - 1 && Iknow[i] == 0) {
                return i;  
            }
        }
        
        // Return -1 if no celebrity is found
        return -1;
    }
}

const M = [
    [0, 1, 1, 0], 
    [0, 0, 0, 0], 
    [1, 1, 0, 0], 
    [0, 1, 1, 0]
];

/* Creating an instance of 
Solution class */
const sol = new Solution(); 

// Function call to find the index of celebrity
const ans = sol.celebrity(M);

console.log("The index of celebrity is:", ans);


// Complexity Analysis:
// Time Complexity: O(N2) (where N is the size of square matrix)

// Traversing the given square matrix to populate the two lists takes O(N2) time.
// Traversing on the lists to identify the celebrity takes O(N) time.
// Space Complexity: O(N)
// The two lists to store the count of how many people each person knows and how many people know each person takes O(N) space each.




//Optimall


https://static.takeuforward.org/premium/Stack%20and%20Queues/FAQs/Celebrity%20Problem/1.png-Z1LwApX9
https://static.takeuforward.org/premium/Stack%20and%20Queues/FAQs/Celebrity%20Problem/2.png-eqH2RG3h
https://static.takeuforward.org/premium/Stack%20and%20Queues/FAQs/Celebrity%20Problem/3.png-BfwxGjpV



class Solution {
    // Function to find the index of celebrity
    celebrity(M) {
        
        // Size of given matrix
        const n = M.length;
        
        // Top and Down pointers
        let top = 0, down = n - 1;
        
        // Traverse for all the people
        while (top < down) {
            
            /* If top knows down, 
            it can not be a celebrity */
            if (M[top][down] == 1) {
                top = top + 1;
            }
            
            /* If down knows top, 
            it can not be a celebrity */
            else if (M[down][top] == 1) {
                down = down - 1;
            }
            
            /* If both do not know each other, 
            both cannot be the celebrity */
            else {
                top++;
                down--;
            }
        }
        
        // Return -1 if no celebrity is found
        if (top > down) return -1;
        
        /* Check if the person pointed 
        by top is celebrity */
        for (let i = 0; i < n; i++) {
            if (i === top) continue;
            
            // Check if it is not a celebrity
            if (M[top][i] == 1 || M[i][top] == 0) {
                return -1;
            }
        }
        
        // Return the index of celebrity
        return top;
    }
}

const M = [
    [0, 1, 1, 0], 
    [0, 0, 0, 0], 
    [1, 1, 0, 0], 
    [0, 1, 1, 0]
];

/* Creating an instance of 
Solution class */
const sol = new Solution(); 

// Function call to find the index of celebrity
const ans = sol.celebrity(M);

console.log("The index of celebrity is:", ans);



// Complexity Analysis:
// Time Complexity: O(N) (where N is the size of given square matrix)

// Eliminating persons takes O(N) time.
// Checking if the last candidate is a celebrity takes O(N) time.
// Space Complexity: O(1)
// Using only a couple of variables.