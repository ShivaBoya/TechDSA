// Job sequencing Problem
// 100
// Medium
// Companies
// Hint
// IFQ
// Given an 2D array Jobs of size Nx3, where Jobs[i][0] represents JobID , Jobs[i][1] represents Deadline , Jobs[i][2] represents Profit associated with that job. Each Job takes 1 unit of time to complete and only one job can be scheduled at a time.



// The profit associated with a job is earned only if it is completed by its deadline. Find the number of jobs and maximum profit.


// Examples:
// Input : Jobs = [ [1, 4, 20] , [2, 1, 10] , [3, 1, 40] , [4, 1, 30] ]

// Output : 2 60

// Explanation : Job with JobID 3 can be performed at time t=1 giving a profit of 40.

// Job with JobID 1 can be performed at time t=2 giving a profit of 20.

// No more jobs can be scheduled, So total Profit = 40 + 20 => 60.

// Total number of jobs completed are two, JobID 1, JobID 3.

// So answer is 2 60.

// Input : Jobs = [ [1, 2, 100] , [2, 1, 19] , [3, 2, 27] , [4, 1, 25] , [5, 1, 15] ]

// Output : 2 127

// Explanation : Job with JobID 1 can be performed at time time t=1 giving a profit of 100.

// Job with JobID 3 can be performed at time t=2 giving a profit of 27.

// No more jobs can be scheduled, So total Profit = 100 + 27 => 127.

// Total number of jobs completed are two, JobID 1, JobID 3.

// So answer is 2 127.

// Input : Jobs = [ [1, 1, 100] , [2, 2, 200] , [3, 3, 300] , [4, 4, 400] ]

// Output:
// 3 1000
// 3 800
// 4 1000
// 4 800

// Submit
// Constraints:
// 1 <= N <= 105
// 1 <= Deadline <= N
// 1 <= Profit <= 500

// Hint 1
// Maintain a timeline (e.g., a list of size equal to the maximum deadline) to keep track of which time slots are occupied. For each job, attempt to schedule it at the latest available time slot before its deadline. If no such slot exists, skip the job.

// Hint 2
// Keep a count of the number of successfully scheduled jobs. Add the profit of each scheduled job to the total profit. At the end, return the number of jobs and the maximum profit.
https://static.takeuforward.org/premium/Greedy%20Algorithms/Scheduling%20and%20Interval%20Problems/Job%20sequencing%20Problem/1.png-MXE5I27X
https://static.takeuforward.org/premium/Greedy%20Algorithms/Scheduling%20and%20Interval%20Problems/Job%20sequencing%20Problem/2.png-bqYN0zQH
https://static.takeuforward.org/premium/Greedy%20Algorithms/Scheduling%20and%20Interval%20Problems/Job%20sequencing%20Problem/3.png-iSclrXWr
https://static.takeuforward.org/premium/Greedy%20Algorithms/Scheduling%20and%20Interval%20Problems/Job%20sequencing%20Problem/4.png-nWyg2fLo
https://static.takeuforward.org/premium/Greedy%20Algorithms/Scheduling%20and%20Interval%20Problems/Job%20sequencing%20Problem/5.png-RGZSQS5Y

class Solution {

    // Function to calculate maximum profit
    JobScheduling(Jobs) {
        // Sort jobs based on profit in descending order
        Jobs.sort((a, b) => b[2] - a[2]);

        // Total number of jobs
        let n = Jobs.length;

        // Get the maximum deadline to complete the jobs
        let maxDeadline = -1;
        for (let it of Jobs) {
            maxDeadline = Math.max(maxDeadline, it[1]);
        }

        // Initialize a hash table to store selected jobs
        let hash = new Array(maxDeadline + 1).fill(-1);

        // Initialize count
        let cnt = 0;

        // Initialize the total profit earned
        let totalProfit = 0;

        // Iterate over each job
        for (let i = 0; i < n; i++) {

            /* Iterate over each deadline slot 
            starting from the job's deadline */
            for (let j = Jobs[i][1] - 1; j >= 0; j--) {

                // If the current deadline slot is available 
                if (hash[j] === -1) {
                    cnt++; // Count of selected jobs
                    hash[j] = Jobs[i][0]; // Mark the job as selected
                    totalProfit += Jobs[i][2]; // Update the total profit

                    // Move to the next job
                    break;
                }
            }
        }

        // Return the array
        return [cnt, totalProfit];
    }
}

const jobs = [[1, 4, 20], [2, 1, 10], [3, 1, 40], [4, 1, 30]];

const solution = new Solution();
const result = solution.JobScheduling(jobs);

// Output the result
console.log("Number of Jobs:", result[0]);
console.log("Maximum Profit:", result[1]);
