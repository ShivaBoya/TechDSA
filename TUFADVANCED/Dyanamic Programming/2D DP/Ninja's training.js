// Ninja's training
// 100
// Medium
// Companies
// Hint
// IFQ
// A ninja has planned a n-day training schedule. Each day he has to perform one of three activities - running, stealth training, or fighting practice. The same activity cannot be done on two consecutive days and the ninja earns a specific number of merit points, based on the activity and the given day.



// Given a n x 3-sized matrix, where matrix[i][0], matrix[i][1], and matrix[i][2], represent the merit points associated with running, stealth and fighting practice, on the (i+1)th day respectively. Return the maximum possible merit points that the ninja can earn.


// Examples:
// Input: matrix = [[10, 40, 70], [20, 50, 80], [30, 60, 90]]

// Output: 210

// Explanation:

// Day 1: fighting practice = 70

// Day 2: stealth training = 50

// Day 3: fighting practice = 90

// Total = 70 + 50 + 90 = 210

// This gives the optimal points.

// Input: matrix = [[70, 40, 10], [180, 20, 5], [200, 60, 30]]

// Output: 290

// Explanation:

// Day 1: running = 70

// Day 2: stealth training = 20

// Day 3: running = 200

// Total = 70 + 20 + 200 = 290

// This gives the optimal points.

// Input: matrix = [[20, 10, 10], [20, 10, 10], [20, 30, 10]]

// Output:
// 70
// 50
// 40
// 60

// Submit
// Constraints:
// 1 <= n <= 104
// n == number of rows in matrix
// 3 == number of columns in matrix
// 0 <= matrix[i][j] <= 1000

// Hint 1
// "Let dp[i][j] be the maximum merit points possible on day i if the ninja performs activity j (j ∈ {0,1,2}). The ninja must pick an activity different from the previous day's to maximize points. The final answer is the maximum value from the last row of dp"

// Hint 2
// "A recursive approach without memoization leads to exponential complexity (O(3^n)) since we explore all choices. Using dynamic programming (O(n)), we store computed results in dp[][] to avoid redundant calculations."


//Recursin
https://static.takeuforward.org/premium/Dynamic%20Programming/2D%20DP/Ninja's%20training/-coPZ9fgv
https://static.takeuforward.org/premium/Dynamic%20Programming/2D%20DP/Ninja's%20training/-qRkJ8-OD
https://static.takeuforward.org/premium/Dynamic%20Programming/2D%20DP/Ninja's%20training/Image_1-BWkDoqT1

class Solution {
    /* Recursive function to calculate the 
    maximum points for the ninja training*/
    func(day, last, points) {
        // Base case
        if (day === 0) {
            let maxi = 0;
        
            /* Calculate the maximum points for the first day
            by choosing an activity different from last one*/
            for (let i = 0; i < 3; i++) {
                if (i !== last) {
                    maxi = Math.max(maxi, points[0][i]);
                }
            }
            // Return the maximum points for the first day
            return maxi;
        }

        // Initialize max points for the current day
        let maxi = 0;
        
        // Iterate through activities for the current day
        for (let i = 0; i < 3; i++) {
            if (i !== last) {
                /* Calculate the points for the current activity
                and add it to the maximum points obtained so far*/
                let activity = points[day][i] + this.func(day - 1, i, points);
                maxi = Math.max(maxi, activity);
            }
        }

        // Return the maximum points for the current day
        return maxi;
    }

    // Function to find the maximum points for ninja training
    ninjaTraining(points) {
        // Get the number of days
        let days = points.length;
        
        // If there are no days, return 0
        if (days === 0) return 0;

        // Return the maximum points
        return this.func(days - 1, 3, points);
    }
}

let points = [
    [10, 40, 70],
    [20, 50, 80],
    [30, 60, 90]
];

// Create an instance of Solution class
let sol = new Solution();

// Print the maximum points for ninja training
console.log(sol.ninjaTraining(points));







//Memoization
https://static.takeuforward.org/premium/Dynamic%20Programming/2D%20DP/Ninja's%20training/-tsbV755s

class Solution {
    /* Recursive function to calculate the 
    maximum points for the ninja training*/
    func(day, last, points, dp) {
        /* If the result for this day and last 
        activity is already calculated, return it */
        if (dp[day][last] !== -1) return dp[day][last];
        
        // Base case
        if (day === 0) {
            let maxi = 0;
        
            /* Calculate the maximum points for the first day
            by choosing an activity different from last one*/
            for (let i = 0; i < 3; i++) {
                if (i !== last) {
                    maxi = Math.max(maxi, points[0][i]);
                }
            }
            //Store the result in dp array and return it
            dp[day][last] = maxi;
            return dp[day][last];
        }

        // Initialize max points for the current day
        let maxi = 0;
        
        // Iterate through activities for the current day
        for (let i = 0; i < 3; i++) {
            if (i !== last) {
                /* Calculate the points for the current activity
                and add it to the maximum points obtained so far*/
                let activity = points[day][i] + this.func(day - 1, i, points, dp);
                maxi = Math.max(maxi, activity);
            }
        }

        //Store the result in dp array and return it
        dp[day][last] = maxi;
        return dp[day][last];
    }

    // Function to find the maximum points for ninja training
    ninjaTraining(points) {
        // Get the number of days
        let days = points.length;
        
        /* Create a memoization table 
        to store intermediate results*/
        let dp = new Array(days);
        for (let i = 0; i < days; i++) {
            dp[i] = new Array(4).fill(-1);
        }

        // Return the maximum points
        return this.func(days - 1, 3, points, dp);
    }
}

let points = [
    [10, 40, 70],
    [20, 50, 80],
    [30, 60, 90]
];

// Create an instance of Solution class
let sol = new Solution();

// Print the maximum points for ninja training
console.log(sol.ninjaTraining(points));


// Complexity Analysis: 
// Time Complexity: O(N*4*3). There are N*4 states and for every state, we are running a for loop iterating three times.

// Space Complexity:O(N) + O(N*4), We are using a recursion stack space(O(N)) and a 2D array (again O(N*4)). Therefore total space complexity will be O(N) + O(N) ≈ O(N)







//Tabulation

https://static.takeuforward.org/premium/Dynamic%20Programming/2D%20DP/Ninja's%20training/-2Uq014hV

class Solution {
    /* Function to find the maximum 
    points for ninja training*/
    ninjaTraining(matrix) {
        let n = matrix.length;
        // Create a 2D DP table to store the maximum points
        let dp = new Array(n);
        for (let i = 0; i < n; i++) {
            dp[i] = new Array(4).fill(0);
        }

        // Initialize the DP table for the first day (day 0)
        dp[0][0] = Math.max(matrix[0][1], matrix[0][2]);
        dp[0][1] = Math.max(matrix[0][0], matrix[0][2]);
        dp[0][2] = Math.max(matrix[0][0], matrix[0][1]);
        dp[0][3] = Math.max(matrix[0][0], Math.max(matrix[0][1], matrix[0][2]));

        // Iterate through the days starting from day 1
        for (let day = 1; day < n; day++) {
            for (let last = 0; last < 4; last++) {
                dp[day][last] = 0;
                // Iterate through the tasks for the current day
                for (let task = 0; task < 3; task++) {
                    if (task !== last) {
                        /* Calculate the points for the current 
                        activity and add it to the maximum points
                        obtained on the previous day */
                        let activity = matrix[day][task] + dp[day - 1][task];

                        /* Update the maximum points for 
                        the current day and last activity*/
                        dp[day][last] = Math.max(dp[day][last], activity);
                    }
                }
            }
        }

        /* The maximum points for the last day with 
        any activity can be found in dp[n-1][3]*/
        return dp[n - 1][3];
    }
}

let points = [
    [10, 40, 70],
    [20, 50, 80],
    [30, 60, 90]
];

// Create an instance of Solution class
let sol = new Solution();

// Print the maximum points for ninja training
console.log(sol.ninjaTraining(points)); 


// Complexity Analysis: 
// Time Complexity: O(N*4*3). There are N*4 states and for every state, we are running a for loop iterating three times.

// Space Complexity:O(N*4), 2D array is being used to store the intermediate calculations.




//Speed Optimaization

https://static.takeuforward.org/premium/Dynamic%20Programming/2D%20DP/Ninja's%20training/-IpvybDX2
https://static.takeuforward.org/premium/Dynamic%20Programming/2D%20DP/Ninja's%20training/-Q-ZxAW37


class Solution {
    /* Function to calculate the maximum 
    points for the ninja training*/
    ninjaTraining(matrix) {
        let n = matrix.length;

        /* Initialize an array to store the maximum
        points for the previous day's activities*/
        let prev = [0, 0, 0, 0];

        // Initialize the prev array for the first day (day 0)
        prev[0] = Math.max(matrix[0][1], matrix[0][2]);
        prev[1] = Math.max(matrix[0][0], matrix[0][2]);
        prev[2] = Math.max(matrix[0][0], matrix[0][1]);
        prev[3] = Math.max(matrix[0][0], Math.max(matrix[0][1], matrix[0][2]));

        // Iterate through the days starting from day 1
        for (let day = 1; day < n; day++) {
            /* Initialize a temporary array to store the 
            maximum points for the current day's activities*/
            let temp = [0, 0, 0, 0];

            for (let last = 0; last < 4; last++) {
                temp[last] = 0;
                // Iterate through the tasks for the current day
                for (let task = 0; task <= 2; task++) {
                    if (task !== last) {
                        /* Calculate the points for the current activity
                        and add it to the maximum points obtained on
                        the previous day*/
                        temp[last] = Math.max(temp[last], matrix[day][task] + prev[task]);
                    }
                }
            }

            // Update prev with maximum points for the current day
            prev = temp;
        }

        /* The maximum points for the last day with 
        any activity can be found in prev[3]*/
        return prev[3];
    }
}

let points = [
    [10, 40, 70],
    [20, 50, 80],
    [30, 60, 90]
];

// Create an instance of Solution class
let sol = new Solution();

// Print the maximum points for ninja training
console.log(sol.ninjaTraining(points)); // Output: 210



// Complexity Analysis: 
// Time Complexity: O(N*4*3). There are N*4 states and for every state, we are running a for loop iterating three times.

// Space Complexity:O(4), We are using an external array of size ‘4’ to store only one row.

