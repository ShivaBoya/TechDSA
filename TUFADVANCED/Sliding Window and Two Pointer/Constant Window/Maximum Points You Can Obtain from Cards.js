// Maximum Points You Can Obtain from Cards
// 100
// Medium
// Companies
// Hint
// IFQ
// Given N cards arranged in a row, each card has an associated score denoted by the cardScore array. Choose exactly k cards. In each step, a card can be chosen either from the beginning or the end of the row. The score is the sum of the scores of the chosen cards.



// Return the maximum score that can be obtained.


// Examples:
// Input : cardScore = [1, 2, 3, 4, 5, 6] , k = 3

// Output : 15

// Explanation : Choosing the rightmost cards will maximize your total score. So optimal cards chosen are the rightmost three cards 4 , 5 , 6.

// Th score is 4 + 5 + 6 => 15.

// Input : cardScore = [5, 4, 1, 8, 7, 1, 3 ] , k = 3

// Output : 12

// Explanation : In first step we will choose card from beginning with score of 5.

// In second step we will choose the card from beginning again with score of 4.

// In third step we will choose the card from end with score of 3.

// The total score is 5 + 4 + 3 => 12

// Input : cardScore = [9, 10, 1, 2, 3, 5] , k = 5

// Output:
// 30
// 29
// 28
// 32

// Submit
// Constraints:
// 1 <= cardScore.length <= 105
// 1 <= cardScore[i] <=104
// 1 <= k <= cardScore.length

// Hint 1
// "Compute the prefix sum for the first k cards from the beginning of the array. Compute the suffix sum for the last k cards from the end of the array. Combine these sums for all possible combinations (e.g., take i cards from the beginning and k−i cards from the end)."

// Hint 2
// Start with k cards from the beginning as the initial score. Gradually replace one card from the beginning with one card from the end, updating the score dynamically to find the maximum.
https://static.takeuforward.org/premium/Sliding%20Window%20and%202%20Pointer/Constant%20Window/Maximum%20Points%20You%20Can%20Obtain%20from%20Cards/1.png-L9Tt7CjO
https://static.takeuforward.org/premium/Sliding%20Window%20and%202%20Pointer/Constant%20Window/Maximum%20Points%20You%20Can%20Obtain%20from%20Cards/2.png-96KVA-JS
https://static.takeuforward.org/premium/Sliding%20Window%20and%202%20Pointer/Constant%20Window/Maximum%20Points%20You%20Can%20Obtain%20from%20Cards/3.png-Y4lB-nCd
https://static.takeuforward.org/premium/Sliding%20Window%20and%202%20Pointer/Constant%20Window/Maximum%20Points%20You%20Can%20Obtain%20from%20Cards/4.png-Ew_Zgaa9


https://static.takeuforward.org/premium/Sliding%20Window%20and%202%20Pointer/Constant%20Window/Maximum%20Points%20You%20Can%20Obtain%20from%20Cards/1.png-GgYzF7_Z
https://static.takeuforward.org/premium/Sliding%20Window%20and%202%20Pointer/Constant%20Window/Maximum%20Points%20You%20Can%20Obtain%20from%20Cards/2.png-WSFtZq0V
https://static.takeuforward.org/premium/Sliding%20Window%20and%202%20Pointer/Constant%20Window/Maximum%20Points%20You%20Can%20Obtain%20from%20Cards/3.png-KlbmpbB_
https://static.takeuforward.org/premium/Sliding%20Window%20and%202%20Pointer/Constant%20Window/Maximum%20Points%20You%20Can%20Obtain%20from%20Cards/4.png-488HmGVC




class Solution {
    // Function to calculate the maximum
    // score after picking k cards
    maxScore(cardScore, k) {
        let lSum = 0, rSum = 0, maxSum = 0;

        // Calculate the initial sum of the first k cards
        for (let i = 0; i < k; i++) {
            lSum += cardScore[i];
            
            /* Initialize maxSum with the
            sum of the first k cards */
            maxSum = lSum;
        }

        // Initialize rightIndex to iterate array from last
        let rightIndex = cardScore.length - 1;
        
        for (let i = k - 1; i >= 0; i--) {
            
            // Remove the score of the ith card from left sum
            lSum -= cardScore[i];   
            
            /* Add the score of the card
            from the right to the right sum */
            rSum += cardScore[rightIndex];  
            
            // Move to the next card from the right
            rightIndex--; 

            // Update maxSum with the maximum sum found so far
            maxSum = Math.max(maxSum, lSum + rSum);
        }

        // Return the maximum score found
        return maxSum; 
    }
}

let nums = [1, 2, 3, 4, 5, 6];

// Create an instance of the Solution class
let sol = new Solution();

let result = sol.maxScore(nums, 3);

// Output the maximum score
console.log("The maximum score is:");
console.log(result);


// Complexity Analysis: 
// Time Complexity:O(2*k). Where k is the size of the window.

// Space Complexity: As no additional space is used, so the Space Complexity is O(1)
