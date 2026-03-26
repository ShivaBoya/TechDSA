// Palindrome partitioning II
// 100
// Hard
// Companies
// Hint
// IFQ
// Given a string s, partition s such that every substring of the partition is a palindrome.Return the minimum cuts needed for a palindrome partitioning of s.


// Examples:
// Input : s = "aab"

// Output : 1

// Explanation : The palindrome partitioning ["aa", "b"] could be produced using 1 cut.

// Input : s = "abaaba"

// Output : 0

// Explanation : The complete string can be considered as a partition as the string itself is palindrome.

// There are other ways to partition the string but it requires more number of cuts.

// Input : s = "abcd"

// Output:
// 4
// 3
// 2
// 1

// Submit
// Constraints:
// 1 <= s.length <= 2000
// s consist of only lowercase English letters

// Hint 1
// Define dp[i] as the minimum number of cuts needed to partition s[0:i] into palindromes. Check all possible palindrome substrings ending at i.

// Hint 2
// "Define isPalindrome[i][j] = True if s[i:j] is a palindrome. Use isPalindrome[i][j] = (s[i] == s[j] && isPalindrome[i+1][j-1]) for efficient checking."






//Recursion
https://static.takeuforward.org/premium/Dynamic%20Programming/MCM%20DP/Palindrome%20partitioning%20II/-imhpC95a
https://static.takeuforward.org/premium/Dynamic%20Programming/MCM%20DP/Palindrome%20partitioning%20II/-gwdX2npK
/*It is a pseudocode and it not tied to
any specific programming language*/

f(i){
    //Partition loop
    for(int j = i; j < n; j++){
        //Calculation
    }
}

/*It is a pseudocode and it not tied to
any specific programming language*/

f(i){
    //Partition loop
    for(int j = i; j < n; j++){
        if(isPalindrome(s, i, j)){
            int cost = 1 + f(j+1, s)
            minCost = min(minCost, cost)
        }
    }
    return minCost
}

https://static.takeuforward.org/premium/Dynamic%20Programming/MCM%20DP/Palindrome%20partitioning%20II/-izCk8Ms9

class Solution {
    // Function to check if substring is a palindrome.
    isPalindrome(i, j, s) {
        while (i < j) {
            if (s[i] !== s[j]) return false;
            i++;
            j--;
        }
        return true;
    }

    /* Recursive function to find the minimum 
    number of partitions to make palindromes.*/
    minPartitions(i, n, str) {
        // Base case: If we've reached the end of string.
        if (i === n) return 0;

        let minCost = Number.MAX_VALUE;
        /* Consider all possible substrings 
        starting from the current index.*/
        for (let j = i; j < n; j++) {
            if (this.isPalindrome(i, j, str)) {
                
                /* If the substring is a palindrome,
                calculate the cost and minimize it.*/
                let cost = 1 + this.minPartitions(j + 1, n, str);
                minCost = Math.min(minCost, cost);
            }
        }
        // Return the result
        return minCost;
    }

    /* Main function to find the minimum number
    of partitions for palindrome partitioning.*/
    minCut(s) {
        let n = s.length;
        /* Calling recursive function and subtracting 
        1 as it counts partitions, not cuts.*/
        return this.minPartitions(0, n, s) - 1;
    }
}
const str = "BABABCBADCEDE";

// Create an instance of Solution class
const sol = new Solution();

// Print the result
console.log("The minimum number of partitions:", sol.minCut(str));


// Complexity Analysis: 
// Time Complexity: Exponential.

// Space Complexity: O(N), As we are using auxiliary stack space.



//Memoization
class Solution {
    // Function to check if substring is a palindrome.
    isPalindrome(i, j, s) {
        while (i < j) {
            if (s[i] !== s[j]) return false;
            i++;
            j--;
        }
        return true;
    }

    /* Recursive function to find the minimum 
    number of partitions to make palindromes.*/
    minPartitions(i, n, str, dp) {
        // Base case: If we've reached the end of string.
        if (i === n) return 0;

        // Check if the subproblem is already solved
        if (dp[i] !== -1) return dp[i];

        let minCost = Number.MAX_VALUE;
        /* Consider all possible substrings 
        starting from the current index.*/
        for (let j = i; j < n; j++) {
            if (this.isPalindrome(i, j, str)) {
                /* If the substring is a palindrome,
                calculate the cost and minimize it.*/
                let cost = 1 + this.minPartitions(j + 1, n, str, dp);
                minCost = Math.min(minCost, cost);
            }
        }
        // Return the result
        dp[i] = minCost;
        return minCost;
    }

    /* Main function to find the minimum number
    of partitions for palindrome partitioning.*/
    minCut(s) {
        let n = s.length;
        let dp = new Array(n).fill(-1);

        /* Calling recursive function and subtracting 
        1 as it counts partitions, not cuts.*/
        return this.minPartitions(0, n, s, dp) - 1;
    }
}

const str = "BABABCBADCEDE";

// Create an instance of Solution class
const sol = new Solution();

// Print the result
console.log("The minimum number of partitions:", sol.minCut(str));


// Complexity Analysis: 
// Time Complexity: O(N2), There are a total of N states and inside each state, a loop of size N(apparently) is running.

// Space Complexity:O(N) + Auxiliary stack space O(N), The first O(N) is for the dp array of size N.







//Tabulation


class Solution {
    // Function to check if substring is a palindrome.
    isPalindrome(i, j, s) {
        while (i < j) {
            if (s[i] !== s[j]) return false;
            i++;
            j--;
        }
        return true;
    }

    /* Function to find the minimum number
    of partitions for palindrome partitioning.*/
    minCut(s) {
        let n = s.length;
        
        /* Create a DP array to store
        the minimum number of partitions.*/
        let dp = new Array(n + 1).fill(0);
        
        // Initialize the last element to 0.
        dp[n] = 0;

        // Loop through the string in reverse order.
        for (let i = n - 1; i >= 0; i--) {
            let minCost = Number.MAX_VALUE;
            
            /* Consider all possible substrings
            starting from the current index.*/
            for (let j = i; j < n; j++) {
                if (this.isPalindrome(i, j, s)) {
                    /* If the substring is a palindrome, 
                    calculate the cost and minimize it.*/
                    let cost = 1 + dp[j + 1];
                    minCost = Math.min(minCost, cost);
                }
            }
            dp[i] = minCost;
        }
        // Subtract 1 as it counts partitions, not cuts.
        return dp[0] - 1;
    }
}

const str = "BABABCBADCEDE";

// Create an instance of Solution class
const sol = new Solution();

// Print the result
console.log("The minimum number of partitions:", sol.minCut(str));



// Complexity Analysis:
// Time Complexity:O(N2), There are a total of N states and inside each state a loop of size N(apparently) is running.

// Space Complexity:O(N), O(N) is for the dp array we have used.


