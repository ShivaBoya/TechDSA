// Distinct subsequences
// 100
// Hard
// Companies
// Hint
// IFQ
// Given two strings s and t, return the number of distinct subsequences of s that equal t.



// A subsequence of a string is a new string generated from the original string with some characters (can be none) deleted without changing the relative order of the remaining characters. For example, "ace" is a subsequence of "abcde" while "aec" is not.



// The task is to count how many different ways we can form t from s by deleting some (or no) characters from s. Return the result modulo 109+7.


// Examples:
// Input: s = "axbxax", t = "axa"



// Output: 2



// Explanation: In the string "axbxax", there are two distinct subsequences "axa":



// (a)(x)bx(a)x

// (a)xb(x)(a)x

// Input: s = "babgbag", t = "bag"



// Output: 5



// Explanation: In the string "babgbag", there are five distinct subsequences "bag":



// (ba)(b)(ga)(g)

// (ba)(bg)(ag)

// (bab)(ga)(g)

// (bab)(g)(ag)

// (babg)(a)(g)

// Input: s = "abcde", t = "ace"

// Output:
// 0
// 1
// 2
// 3

// Submit
// Constraints:
// 1 <= s.length, t.length <= 1000

// Hint 1
// Define dp[i][j] as the number of ways to form t[0:j] using s[0:i].

// Hint 2
// "If s[i-1] == t[j-1], we can either: Use s[i-1] to match t[j-1] (dp[i-1][j-1]). Ignore s[i-1] and continue matching (dp[i-1][j]) and If s[i-1] ≠ t[j-1], we must ignore s[i-1]."




//Recursion
https://static.takeuforward.org/premium/Dynamic%20Programming/DP%20on%20strings/Distinct%20subsequences/-fgUT8NoR
https://static.takeuforward.org/premium/Dynamic%20Programming/DP%20on%20strings/Distinct%20subsequences/-IKpqVzj3
https://static.takeuforward.org/premium/Dynamic%20Programming/DP%20on%20strings/Distinct%20subsequences/-8P8YB7xM
https://static.takeuforward.org/premium/Dynamic%20Programming/DP%20on%20strings/Distinct%20subsequences/-HhTvkmap
https://static.takeuforward.org/premium/Dynamic%20Programming/DP%20on%20strings/Distinct%20subsequences/-U2dHoJOb

/*It is pseudocode and it is not related 
to any specific programming language */
f(i, j){
    if(s[i] == t[j]){
        return f(i-1, j-1) + f(i-1, j)
    }
     else
        return f(i-1, j)
}


class Solution {
    constructor() {
        this.prime = 1000000007;
    }
    /* Function to count the number of
    distinct subsequences of s2 in s1*/
    countUtil(s1, s2, ind1, ind2) {
        /* If s2 has been completely matched,
        return 1 (found a valid subsequence)*/
        if (ind2 < 0) return 1;
        
        /* If s1 has been completely traversed
        but s2 hasn't, return 0*/
        if (ind1 < 0) return 0;

        let result = 0;
        
        /* If the characters match, consider two options:
        either leave one character in s1 and s2 or leave 
        one character in s1 and continue matching s2*/
        if (s1[ind1] === s2[ind2]) {
            let leaveOne = this.countUtil(s1, s2, ind1 - 1, ind2 - 1);
            let stay = this.countUtil(s1, s2, ind1 - 1, ind2);

            result = (leaveOne + stay) % this.prime;
        } else {
            /* If characters don't match, just leave
            one character in s1 and continue matching s2*/
            result = this.countUtil(s1, s2, ind1 - 1, ind2);
        }
        // Return the result
        return result;
    }
    /* Function to count the number of
    distinct subsequences of s in t*/
    distinctSubsequences(s, t) {
        let lt = s.length;
        let ls = t.length;
        return this.countUtil(s, t, lt - 1, ls - 1);
    }
}

let s1 = "babgbag";
let s2 = "bag";

//Create an instace of Solution class
let sol = new Solution();

// Print the result
console.log("The Count of Distinct Subsequences is " + sol.distinctSubsequences(s1, s2));


// Complexity Analysis:
// Time Complexity: Exponential

// Space Complexity: O(N+M), We are using a recursion stack space (O(N+M)).





//Memoization




//Tabulation

https://static.takeuforward.org/premium/Dynamic%20Programming/DP%20on%20strings/Distinct%20subsequences/-hh4x6M82

class Solution {
    constructor() {
        this.prime = 1000000007;
    }
    /* Function to count the number of
    distinct subsequences of s2 in s1*/
    countUtil(s1, s2, ind1, ind2, dp) {
        /* If s2 has been completely matched,
        return 1 (found a valid subsequence)*/
        if (ind2 < 0) return 1;
        
        /* If s1 has been completely traversed
        but s2 hasn't, return 0*/
        if (ind1 < 0) return 0;
        
        /* If the result for this state has
        already been calculated, return it*/
        if (dp[ind1][ind2] !== -1) return dp[ind1][ind2];

        let result = 0;
        
        /* If the characters match, consider two options:
        either leave one character in s1 and s2 or leave 
        one character in s1 and continue matching s2*/
        if (s1[ind1] === s2[ind2]) {
            let leaveOne = this.countUtil(s1, s2, ind1 - 1, ind2 - 1, dp);
            let stay = this.countUtil(s1, s2, ind1 - 1, ind2, dp);

            result = (leaveOne + stay) % this.prime;
        } else {
            /* If characters don't match, just leave
            one character in s1 and continue matching s2*/
            result = this.countUtil(s1, s2, ind1 - 1, ind2, dp);
        }
        // Store the result and return it
        dp[ind1][ind2] = result;
        return result;
    }
    /* Function to count the number of
    distinct subsequences of s in t*/
    distinctSubsequences(s, t) {
        let lt = s.length;
        let ls = t.length;
        let dp = Array.from({ length: lt }, () => Array(ls).fill(-1));
        return this.countUtil(s, t, lt - 1, ls - 1, dp);
    }
}

let s1 = "babgbag";
let s2 = "bag";

//Create an instace of Solution class
let sol = new Solution();

// Print the result
console.log("The Count of Distinct Subsequences is " + sol.distinctSubsequences(s1, s2));

// Complexity Analysis:
// Time Complexity: O(N*M), Where N is the length of string 's' and M is the length of string 't'. As there are N*M states therefore at max ‘N*M’ new problems will be solved.

// Space Complexity: O(N*M) + O(N+M), We are using a recursion stack space (O(N+M)) and a 2D array ( O(N*M)).
https://static.takeuforward.org/premium/Dynamic%20Programming/DP%20on%20strings/Distinct%20subsequences/-9nHp1IOA

class Solution {
    constructor() {
        this.prime = 1000000007;
    }
    /* Function to count the number of
    distinct subsequences of s in t*/
    distinctSubsequences(s, t) {
        let n = s.length;
        let m = t.length;
        let dp = Array.from({ length: n + 1 }, () => Array(m + 1).fill(0));

        /* Initialize the first row: empty string t can 
        be matched with any non-empty s in one way*/
        for (let i = 0; i <= n; i++) {
            dp[i][0] = 1;
        }

        /* Initialize the first column:
        s can't match any non-empty t*/
        for (let i = 1; i <= m; i++) {
            dp[0][i] = 0;
        }
        // Fill in the DP array
        for (let i = 1; i <= n; i++) {
            for (let j = 1; j <= m; j++) {
                if (s[i - 1] === t[j - 1]) {
                    /* If the characters match, consider two options:
                    either leave one character in s and t or leave
                    one character in s and continue matching t*/
                    dp[i][j] = (dp[i - 1][j - 1] + dp[i - 1][j]) % this.prime;
                } else {
                    /* If the characters don't match, we can
                    only leave the current character in s*/
                    dp[i][j] = dp[i - 1][j];
                }
            }
        }

        /* The value at dp[n][m] contains 
        the count of distinct subsequences*/
        return dp[n][m];

    }
}

let s1 = "babgbag";
let s2 = "bag";

//Create an instace of Solution class
let sol = new Solution();

// Print the result
console.log("The Count of Distinct Subsequences is " + sol.distinctSubsequences(s1, s2));

// Complexity Analysis:
// Time Complexity: O(N*M), Where N is the length of string 's' and M is the length of string 't'. As there are two nested loops used.

// Space Complexity: O(N*M), We are using a 2D array ( O(N*M)).



//Space Optimoization


https://static.takeuforward.org/premium/Dynamic%20Programming/DP%20on%20strings/Distinct%20subsequences/-ieClrP1E


class Solution {
    constructor() {
        this.prime = 1000000007;
    }

    /* Function to count the number of
    distinct subsequences of s in t*/
    distinctSubsequences(s, t) {
        let n = s.length;
        let m = t.length;
        /* Declare an array to store the count of 
        distinct subsequences for each character in t*/
        let prev = Array(m + 1).fill(0);

        // Initialize the count for an empty string (base case)
        prev[0] = 1;

        // Iterate through s and t to calculate counts
        for (let i = 1; i <= n; i++) {
            /* Iterate in reverse direction to
            avoid overwriting values prematurely*/
            for (let j = m; j >= 1; j--) {
                if (s[i - 1] === t[j - 1]) {
                    /* If the characters match, consider two options:
                    either leave one character in s and t or leave 
                    one character in s and continue matching t*/
                    prev[j] = (prev[j - 1] + prev[j]) % this.prime;
                }
                /* No need for an else statement since we
                can simply leave the previous count as is*/
            }
        }

        /* The value at prev[m] contains
        the count of distinct subsequences*/
        return prev[m];
    }
}
let s1 = "babgbag";
let s2 = "bag";

//Create an instance of Solution class
let sol = new Solution();

//Print the result
console.log("The Count of Distinct Subsequences is " + sol.distinctSubsequences(s1, s2));




// Complexity Analysis:
// Time Complexity: O(N*M), Where N is the length of string 's' and M is the length of string 't'. As there are two nested loops used.

// Space Complexity: O(M), We are using an external array of size ‘M+1’ to store only one row.