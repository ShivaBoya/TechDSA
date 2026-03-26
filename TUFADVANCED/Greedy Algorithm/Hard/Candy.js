// Candy
// 100
// Hard
// Companies
// Hint
// IFQ
// A line of N kids is standing there. The rating values listed in the integer array ratings are assigned to each kid.



// These kids are receiving candy, according to the following criteria:

// 1) There must be at least one candy for every child.

// 2) Kids whose scores are higher than their neighbours receive more candies than their neighbours.

// Return the minimum number of candies needed to distribute among children.


// Examples:
// Input : ratings = [1, 0, 5]



// Output : 5



// Explanation : The distribution of candies will be 2 , 1 , 2 to first , second , third child respectively.

// Input : ratings = [1, 2, 2]



// Output : 4



// Explanation : The distribution of candies will be 1 , 2 , 1 to first , second , third child respectively.

// The third gets only 1 candy because it satisfy above two criteria.

// Input : ratings = [1, 2, 1, 4, 5]

// Output:
// 6
// 7
// 8
// 9

// Submit
// Constraints:
// 1 <= n <= 104
// 1 <= ratings[i] <= 105

// Similar Problems

// Hint 1
// Start by giving each child one candy to satisfy the first condition (at least one candy per child). Adjust the candy counts during the two passes to ensure the second condition is met.

// Hint 2
// After both passes, the candy count for each child will reflect the minimum candies needed to satisfy the conditions. Sum these values to get the total number of candies required.
//Brute

https://static.takeuforward.org/premium/Greedy%20Algorithms/Hard/Candy/brute-wvZ2_1SA



class Solution {
    // To calculate number of candies
    candy(ratings) {
        // Get number of children
        const n = ratings.length;
        // If no children, return 0
        if (n === 0) return 0;

        /*Initialize arrays to store candies
        for each child from left and right*/
        const left = new Array(n).fill(1);
        const right = new Array(n).fill(1);

        /*Left to right pass
        Traverse the ratings from left to right
        to adjust candies based on ratings*/
        for (let i = 1; i < n; ++i) {
            /*If the current child's rating is
            higher than the previous one*/
            if (ratings[i] > ratings[i - 1]) {
                /*Give the current child one
                more candy than the previous one*/
                left[i] = left[i - 1] + 1;
            }
        }

        /*Right to left pass
        Traverse the ratings from right to left
        to adjust candies based on ratings*/
        for (let i = n - 2; i >= 0; --i) {
            /*If the current child's rating is
            higher than the next one*/
            if (ratings[i] > ratings[i + 1]) {
                /*Give the current child one
                more candy than the next one*/
                right[i] = right[i + 1] + 1;
            }
        }

        /*Combine results
        Calculate the total number of candies
        needed by taking the maximum from
        left and right for each child*/
        let ans = 0;
        for (let i = 0; i < n; ++i) {
            /*Each child gets the maximum
            candies from left and right*/
            ans += Math.max(left[i], right[i]);
        }

        // Return total
        return ans;
    }
}

const ratings = [1, 0, 2];
const sol = new Solution();
const result = sol.candy(ratings);
console.log("Minimum candies required:", result);


// Complexity Analysis
// Time Complexity: O(3N) where N is the number of children. We make a left-to-right pass, a right-to-left pass and a last pass to combine the results.

// Space Complexity: O(2N) where N is the number of children. We create two additional arrays left and right to keep track of the minimum number of candies when considering left and right neighbours.

//Better


class Solution {
    // To calculate number of candies
    candy(ratings) {
        // Get number of children
        let n = ratings.length;
        // If no children, return 0
        if (n === 0) return 0;

        /* Initialize arrays to store candies
           for each child from left and right */
        let left = new Array(n).fill(1);
        
        /* Left to right pass
           Traverse the ratings from left to right
           to adjust candies based on ratings */
        for (let i = 1; i < n; ++i) {
            /* If the current child's rating is
               higher than the previous one */
            if (ratings[i] > ratings[i - 1]) {
                /* Give the current child one
                   more candy than the previous one */
                left[i] = left[i - 1] + 1;
            }
        }
        
        let cur = 1;
        let right = 1;
        let sum = Math.max(1, left[n - 1]);
        /* Right to left pass
           Traverse the ratings from right to left
           to adjust candies based on ratings */
        for (let i = n - 2; i >= 0; --i) {
           /* If the current child's rating is
              higher than the next one */
            if (ratings[i] > ratings[i + 1]) {
               /* Give the current child one
                  more candy than the next one */
                cur = right + 1;
            } else {
                cur = 1;
            }
            right = cur;
            sum += Math.max(left[i], cur);
        }
        // Return total
        return sum;
    }
}
const sol = new Solution();
const ratings = [1, 0, 2];

const result = sol.candy(ratings);

console.log("Minimum candies required: " + result);


// Complexity Analysis
// Time Complexity: O(2N) where N is the number of children. We make a left-to-right pass and in the next pass we are calculating the sum and the candies for left-to-right pass together.

// Space Complexity: O(N) where N is the number of children. We create only one additional array 'left' to keep track of the minimum number of candies when considering left neighbours.


//Optimal
https://static.takeuforward.org/premium/Greedy%20Algorithms/Hard/Candy/1.png-dQ7Ju8Po
https://static.takeuforward.org/premium/Greedy%20Algorithms/Hard/Candy/2.png-66069l9-
https://static.takeuforward.org/premium/Greedy%20Algorithms/Hard/Candy/3.png-tpRQ13En
https://static.takeuforward.org/premium/Greedy%20Algorithms/Hard/Candy/4.png-zcdvNksq
https://static.takeuforward.org/premium/Greedy%20Algorithms/Hard/Candy/5.png-OfRuc0Kk

class Solution {
    // To calculate the number of candies
    candy(ratings) {
        // Size of the ratings array
        const n = ratings.length;
        
        // Initialize index variable
        let i = 1;
        
        /*Initialize the total number of candies,
        starting with one candy for the first child*/
        let sum = 1;
        
        // Loop the ratings array
        while (i < n) {
            
            /*Check if the current child's rating
            is equal to the previous one*/
            if (ratings[i] === ratings[i - 1]) {
                
               /* If so, give the current child one
                more candy than the previous one*/
                sum += 1;
                
               /* Move to the next child*/
                i++;
                
                /*Skip the rest of the loop and
                move to the next iteration*/
                continue;
            }
            
           /* Initialize the candy count
            for increasing rating trend*/
            let peak = 1;
            
            // Loop through increasing ratings trend
            while (i < n && ratings[i] > ratings[i - 1]) {
                
                /*Increment candy count
                for increasing trend*/
                peak += 1;
                
                /*Update the total
                number of candies*/
                sum += peak;
                
                // Move to next
                i++;
            }
            
            /*Initialize the candy count
            for decreasing rating trend*/
            let down = 1;
            
            // Loop through decreasing ratings trend
            while (i < n && ratings[i] < ratings[i - 1]) {
                
                /*Update the total number of
                candies for decreasing trend*/
                sum += down;
                
                // Move to next
                i++;
                
                /*Increment the candy
                count for decreasing trend*/
                down++;
            }
            
            /*Check if the candy count for
            decreasing trend exceeds the peak*/
            if (down > peak) {
                /*Adjust the total number of
                candies to satisfy the condition*/
                sum += (down - peak);
            }
        }
        
        // Return total candies
        return sum;
    }
}

const ratings = [0, 2, 4, 3, 2, 1, 1, 3, 4, 6, 4, 0, 0];
console.log("Ratings of Children: ", ratings);
const sol = new Solution();
const result = sol.candy(ratings);
console.log("Minimum number of candies needed: ", result);



// Complexity Analysis
// Time Complexity: O(N) where N is the number of children in the line. The algorithm makes a single pass through the rating array, processing each child a fixed number of times. Each child is evaluated once during the main loop, and at most once more during the increasing and decreasing sequences.

// Space Complexity: O(1) as the algorithm uses no extra space.



