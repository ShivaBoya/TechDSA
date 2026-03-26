// Minimum number of platforms required for a railway
// 100
// Medium
// Companies
// Hint
// IFQ
// Given the arrival and departure times of all trains reaching a particular railway station, determine the minimum number of platforms required so that no train is kept waiting. Consider all trains arrive and depart on the same day.



// In any particular instance, the same platform cannot be used for both the departure of one train and the arrival of another train, necessitating the use of different platforms in such cases.


// Examples:
// Input : Arrival = [0900, 0940, 0950, 1100, 1500, 1800] , Departure = [0910, 1200, 1120, 1130, 1900, 2000]



// Output : 3



// Explanation : The first , second , fifth number train can use the platform 1.

// The third and sixth train can use the platform 2.

// The fourth train will use platform 3.

// So total we need 3 different platforms for the railway station so that no train is kept waiting.

// Input : Arrival = [0900, 1100, 1235] , Departure = [1000, 1200, 1240]



// Output : 1



// Explanation : All the three trains can use the platform 1.

// So we required only 1 platform.

// Input : Arrival = [0900, 1000, 1200] , Departure = [1000, 1200, 1240]

// Output:
// 1
// 2
// 3
// 4

// Submit
// Constraints:
// 1 <= N <= 105
// 0000 <= Arrival[i] <= Departure[i] <= 2359

// Hint 1
// Create two separate arrays: one for arrival times and one for departure times. Sort both arrays independently.

// Hint 2
// Use two pointers. One pointer for arrival times and another for departure times. Traverse the arrays. If a train arrives before the previous train departs, increment the platform count.

//Brute
https://static.takeuforward.org/premium/Greedy%20Algorithms/Scheduling%20and%20Interval%20Problems/Minimum%20number%20of%20platforms%20required%20for%20a%20railway/-FI1AHVX2


class Solution {
    // Function to find minimum number of platforms required
    findPlatform(Arrival, Departure) {
        let n = Arrival.length;

        // To store the result
        let ans = 1;

        // Iterate on the trains platforms
        for (let i = 0; i < n; i++) {
            
            let count = 1;

            // Iterate on all the trains 
            for (let j = 0; j < n; j++) {
                // Check with other trains
                if (i !== j) {

                    // Check for the overlapping trains 
                    if (Arrival[i] >= Arrival[j] && Departure[j] >= Arrival[i]) {
                        // Increment count
                        count++;
                    }

                    // Update the minimum platforms needed
                    ans = Math.max(ans, count);
                }
            }
        }

        // Return number of platforms
        return ans;
    }
}

// Main execution
const arr = [900, 945, 955, 1100, 1500, 1800];
const dep = [920, 1200, 1130, 1150, 1900, 2000];

// Creating an instance of Solution class
const sol = new Solution();

// Function call to find minimum number of platforms required
const ans = sol.findPlatform(arr, dep);

console.log("Minimum number of Platforms required:", ans);


//Optimal
https://static.takeuforward.org/premium/Greedy%20Algorithms/Scheduling%20and%20Interval%20Problems/Minimum%20number%20of%20platforms%20required%20for%20a%20railway/image1-wRERh25I

class Solution {
//  To find number of platforms
    findPlatform(Arrival, Departure) {
        let n = Arrival.length;

        // Sort both arrival and departure arrays
        Arrival.sort((a, b) => a - b);
        Departure.sort((a, b) => a - b);

        let ans = 1;
        let count = 1;
        let i = 1, j = 0;

        // Iterate through the arrays
        while (i < n && j < n) {
            if (Arrival[i] <= Departure[j]) {
                // Increment count
                count++;
                i++;
            } else {
                // Decrement count
                count--;
                j++;
            }
            // Find maximum
            ans = Math.max(ans, count);
        }
        return ans;
    }
}

// Test the solution
let arr = [900, 945, 955, 1100, 1500, 1800];
let dep = [920, 1200, 1130, 1150, 1900, 2000];

let solution = new Solution();
console.log("Minimum number of Platforms required:", solution.findPlatform(arr, dep));
