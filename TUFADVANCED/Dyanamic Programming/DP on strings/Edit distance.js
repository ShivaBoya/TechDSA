// Edit distance
// 100
// Hard
// Companies
// Hint
// IFQ
// Given two strings start and target, you need to determine the minimum number of operations required to convert the string start into the string target. The operations you can use are:



// Insert a character: Add any single character at any position in the string.

// Delete a character: Remove any single character from the string.

// Replace a character: Change any single character in the string to another character.



// The goal is to transform start into target using the fewest number of these operations.


// Examples:
// Input: start = "planet", target = "plan"

// Output: 2

// Explanation: 

// To transform "planet" into "plan", the following operations are required:

// 1. Delete the character 'e': "planet" -> "plan"

// 2. Delete the character 't': "plan" -> "plan"

// Thus, a total of 2 operations are needed.

// Input: start = "abcdefg", target = "azced"

// Output: 4

// Explanation: 

// To transform "abcdefg" into "azced", the following operations are required:

// 1. Replace 'b' with 'z': "abcdefg" -> "azcdefg"

// 2. Delete 'd': "azcdefg" -> "azcefg"

// 3. Delete 'f': "azcefg" -> "azceg"

// 4. Replace 'g' with 'd': "azceg" -> "azced"

// Thus, a total of 4 operations are needed.

// Input: start = "saturday", target = "sunday"

// Output:
// 2
// 4
// 5
// 3

// Submit
// Constraints:
// 1 ≤ start.length, target.length ≤ 1000

// Similar Problems

// Hint 1
// Define dp[i][j] as the minimum number of operations required to convert start[0:i] into target[0:j].

// Hint 2
// If start[i-1] == target[j-1], no operation is needed dp[i][j]=dp[i−1][j−1]. Otherwise, we can insert, delete and replace.






//Recursion
https://static.takeuforward.org/premium/Dynamic%20Programming/DP%20on%20strings/Edit%20distance/-eYXEpFia
https://static.takeuforward.org/premium/Dynamic%20Programming/DP%20on%20strings/Edit%20distance/-Q2IQvAlk
https://static.takeuforward.org/premium/Dynamic%20Programming/DP%20on%20strings/Edit%20distance/-P8m6eUx1
https://static.takeuforward.org/premium/Dynamic%20Programming/DP%20on%20strings/Edit%20distance/-Y7rAJ9pb
https://static.takeuforward.org/premium/Dynamic%20Programming/DP%20on%20strings/Edit%20distance/-Ge4LZ0v7
https://static.takeuforward.org/premium/Dynamic%20Programming/DP%20on%20strings/Edit%20distance/--0Jk_U0A

/*It is pseudocode and it is not related 
to any specific programming language */
f(i, j){
    if(S1[i] == S2[j]){
        return f(i-1, j-1)
    }
     else
        return 1 + min(f(i-1, j-1), f(i-1, j), f(i, j-1))
}

class Solution {
    /* Function to calculate the edit
    distance between two strings*/
    editDistanceUtil(S1, S2, i, j) {
        // Base cases
        if (i < 0) return j + 1;
        if (j < 0) return i + 1;

        /* If the characters at the current
        positions match, no operation is needed*/
        if (S1.charAt(i) === S2.charAt(j)) {
            return 0 + this.editDistanceUtil(S1, S2, i - 1, j - 1);
        }
        // Take minimum of three choices
        else {
            return 1 + Math.min(this.editDistanceUtil(S1, S2, i - 1, j - 1),
                                  Math.min(this.editDistanceUtil(S1, S2, i - 1, j),
                                           this.editDistanceUtil(S1, S2, i, j - 1)));
        }
    }
    /* Function to calculate the minimum number of
    operations required to transform start into target*/
    editDistance(start, target) {
        const n = start.length;
        const m = target.length;

        /* Call the utility function with
        the last indices of both strings*/
        return this.editDistanceUtil(start, target, n - 1, m - 1);
    }
}

const s1 = "horse";
const s2 = "ros";

// Create an instance of Solution
const sol = new Solution();

// Call the editDistance function and print the result
console.log("The minimum number of operations required is:", sol.editDistance(s1, s2));


// Complexity Analysis:
// Time Complexity: Exponential .

// Space Complexity: O(N+M), where N is the length of string S1 and M is the length of string S2. As we are using a recursion stack space(O(N+M)).




//Momoization

https://static.takeuforward.org/premium/Dynamic%20Programming/DP%20on%20strings/Edit%20distance/-2xOSvRku

class Solution {
    /* Function to calculate the edit
    distance between two strings*/
    editDistanceUtil(S1, S2, i, j, dp) {
        // Base cases
        if (i < 0) return j + 1;
        if (j < 0) return i + 1;

        /* If the result for this state has
        already been calculated, return it*/
        if (dp[i][j] !== -1) return dp[i][j];

        /* If the characters at the current
        positions match, no operation is needed*/
        if (S1.charAt(i) === S2.charAt(j)) {
            dp[i][j] = 0 + this.editDistanceUtil(S1, S2, i - 1, j - 1, dp);
            return dp[i][j];
        }
        // Take minimum of three choices
        else {
            dp[i][j] = 1 + Math.min(this.editDistanceUtil(S1, S2, i - 1, j - 1, dp),
                                  Math.min(this.editDistanceUtil(S1, S2, i - 1, j, dp),
                                           this.editDistanceUtil(S1, S2, i, j - 1, dp)));
            return dp[i][j];
        }
    }
    /* Function to calculate the minimum number of
    operations required to transform start into target*/
    editDistance(start, target) {
        const n = start.length;
        const m = target.length;

        // Create a DP table to memoize results
        const dp = Array.from({ length: n }, () => Array(m).fill(-1));

        /* Call the utility function with
        the last indices of both strings*/
        return this.editDistanceUtil(start, target, n - 1, m - 1, dp);
    }
}

const s1 = "horse";
const s2 = "ros";

// Create an instance of Solution
const sol = new Solution();

// Call the editDistance function and print the result
console.log("The minimum number of operations required is:", sol.editDistance(s1, s2));

// Complexity Analysis:
// Time Complexity: O(N*M), where N is the length of string S1 and M is the length of string S2. There are N*M states therefore at max ‘N*M’ new problems will be solved.

// Space Complexity: O(N+M) + O(N*M), Where N is the length of string S1 and M is the length of S2. As we are using a recursion stack space(O(N+M)) and an array of size N*M.





//Tabulation

https://static.takeuforward.org/premium/Dynamic%20Programming/DP%20on%20strings/Edit%20distance/-qYz48n3S

class Solution {
    /* Function to calculate the minimum number 
    of operations required to transform start into target */
    editDistance(start, target) {
        const n = start.length;
        const m = target.length;

        // Create a DP table to store edit distances
        const dp = Array.from({ length: n + 1 }, () => Array(m + 1).fill(0));

        // Initialize the first row and column
        for (let i = 0; i <= n; i++) {
            dp[i][0] = i;
        }
        for (let j = 0; j <= m; j++) {
            dp[0][j] = j;
        }

        // Fill in the DP table
        for (let i = 1; i <= n; i++) {
            for (let j = 1; j <= m; j++) {
                // If characters match, no additional cost
                if (start[i - 1] === target[j - 1]) {
                    dp[i][j] = dp[i - 1][j - 1];
                } 
                // Take minimum of three choices
                else {
                    dp[i][j] = 1 + Math.min(dp[i - 1][j - 1], Math.min(dp[i - 1][j], dp[i][j - 1]));
                }
            }
        }

        // The value at dp[n][m] contains the edit distance
        return dp[n][m];
    }
}

const s1 = "horse";
const s2 = "ros";

// Create an instance of Solution
const sol = new Solution();

// Call the editDistance function and print the result
console.log("The minimum number of operations required is:", sol.editDistance(s1, s2));


// Complexity Analysis:
// Time Complexity: O(N*M), where N is the length of string S1 and M is the length of string S2. There are two nested loops used to solve this problem.

// Space Complexity: O(N*M), Where N is the length of string S1 and M is the length of S2. As we are using an array of size N*M.


//Space Optimoization




class Solution {
    /* Function to calculate the minimum number 
    of operations required to transform start into target */
    editDistance(start, target) {
        const n = start.length;
        const m = target.length;

        /* Declare two arrays to store previous
        and current row of edit distances */
        const prev = new Array(m + 1).fill(0);
        const cur = new Array(m + 1).fill(0);

        // Initialize the first row
        for (let j = 0; j <= m; j++) {
            prev[j] = j;
        }

        // Calculate edit distances row by row
        for (let i = 1; i <= n; i++) {
            // Initialize the first column of current row
            cur[0] = i;
            for (let j = 1; j <= m; j++) {
                // If the characters match, no additional cost
                if (start[i - 1] === target[j - 1]) {
                    cur[j] = prev[j - 1];
                } else {
                    // Take minimum of three choices
                    cur[j] = 1 + Math.min(prev[j - 1], Math.min(prev[j], cur[j - 1]));
                }
            }
            // Update the previous row with current row
            for (let k = 0; k <= m; k++) {
                prev[k] = cur[k];
            }
        }

        // The value at cur[m] contains the edit distance
        return cur[m];
    }
}

const s1 = "horse";
const s2 = "ros";

// Create an instance of Solution
const sol = new Solution();

// Call the editDistance function and print the result
console.log("The minimum number of operations required is:", sol.editDistance(s1, s2));


// Complexity Analysis:
// Time Complexity: O(N*M), where N is the length of string S1 and M is the length of string S2. There are two nested loops used to solve this problem.

// Space Complexity: O(M), Where N is the length of string S1 and M is the length of S2. As we are using arrays of size M+1.