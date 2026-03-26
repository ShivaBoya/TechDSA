// Non-overlapping Intervals
// 100
// Medium
// Companies
// Hint
// IFQ
// Given an array of N intervals in the form of (start[i], end[i]), where start[i] is the starting point of the interval and end[i] is the ending point of the interval, return the minimum number of intervals that need to be removed to make the remaining intervals non-overlapping.


// Examples:
// Input : Intervals = [ [1, 2] , [2, 3] , [3, 4] ,[1, 3] ]



// Output : 1



// Explanation : You can remove the interval [1, 3] to make the remaining interval non overlapping.

// Input : Intervals = [ [1, 3] , [1, 4] , [3, 5] , [3, 4] , [4, 5] ]



// Output : 2



// Explanation : You can remove the intervals [1, 4] and [3, 5] and the remaining intervals becomes non overlapping.

// Input : Intervals = [ [1, 10] , [1, 4] , [3, 8] , [3, 4] , [4, 5] ]

// Output:
// 1
// 2
// 3
// 4

// Submit
// Constraints:
// 1 <= Intervals.length <= 105
// 0 <= start[i] < end[i] <= 105
// Intervals[i].length = 2

// Similar Problems

// Hint 1
// Sort the intervals based on their end values in ascending order. If two intervals have the same end, sort by their start. After sorting, initialize a variable to keep track of the end time of the last selected interval.

// Hint 2
// Traverse the intervals. If the start time of the current interval is greater than or equal to the end time of the last selected interval, keep the current interval and update the end time. If the intervals overlap (i.e., the start time is less than the current end time), increment the count of intervals to be removed.

https://static.takeuforward.org/premium/Greedy%20Algorithms/Scheduling%20and%20Interval%20Problems/Non-overlapping%20Intervals/image1-5UYjluQn


class Solution {
    // Comparator function to compare intervals based on their ending times
    static comp(a, b) {
        // Compare the ending times of the intervals
        return a[1] - b[1];
    }

    // Function to count the maximum number of non-overlapping intervals
    MaximumNonOverlappingIntervals(intervals) {
        // Sort the intervals based on their ending times
        intervals.sort(Solution.comp);

        // Get total number of intervals
        const n = intervals.length;

        // Initialize counter
        let cnt = 1;

        // Keep track of the ending time
        let lastEndTime = intervals[0][1];

        // Iterate through all intervals
        for (let i = 1; i < n; i++) {
            /* Check if the starting time of 
            the current interval is greater
            than or equal to the ending time of
             the last selected interval */
            if (intervals[i][0] >= lastEndTime) {
                // Increment counter
                cnt++;
                // Update the ending time
                lastEndTime = intervals[i][1];
            }
        }
        return n-cnt;
    }
}

// Example usage
const obj = new Solution();
const intervals = [[0, 5], [3, 4], [1, 2], [5, 9], [7, 9]];

intervals.forEach((interval, i) => {
    console.log(`Interval ${i + 1} Start: ${interval[0]} End: ${interval[1]}`);
});

const ans = obj.MaximumNonOverlappingIntervals(intervals);
console.log(`Maximum Non-Overlapping Intervals: ${ans}`);
