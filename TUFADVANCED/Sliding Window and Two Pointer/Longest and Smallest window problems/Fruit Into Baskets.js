// Fruit Into Baskets
// 100
// Hard
// Companies
// Hint
// IFQ
// There is only one row of fruit trees on the farm, oriented left to right. An integer array called fruits represents the trees, where fruits[i] denotes the kind of fruit produced by the ith tree.



// The goal is to gather as much fruit as possible, adhering to the owner's stringent rules:



// 1) There are two baskets available, and each basket can only contain one kind of fruit. The quantity of fruit each basket can contain is unlimited.

// 2) Start at any tree, but as you proceed to the right, select exactly one fruit from each tree, including the starting tree. One of the baskets must hold the harvested fruits.

// 3) Once reaching a tree with fruit that cannot fit into any basket, stop.



// Return the maximum number of fruits that can be picked.


// Examples:
// Input : fruits = [1, 2, 1]

// Output : 3

// Explanation : We will start from first tree.

// The first tree produces the fruit of kind '1' and we will put that in the first basket.

// The second tree produces the fruit of kind '2' and we will put that in the second basket.

// The third tree produces the fruit of kind '1' and we have first basket that is already holding fruit of kind '1'. So we will put it in first basket.

// Hence we were able to collect total of 3 fruits.

// Input : fruits = [1, 2, 3, 2, 2]

// Output : 4

// Explanation : we will start from second tree.

// The first basket contains fruits from second , fourth and fifth.

// The second basket will contain fruit from third tree.

// Hence we collected total of 4 fruits.

// Input : fruits = [1, 2, 3, 4, 5]

// Output:
// 1
// 2
// 3
// 4

// Submit
// Constraints:
// 1 <= fruits.length <= 105
// 0 <= fruits[i] < fruits.length

// Hint 1
// Use a sliding window approach. Expand the window to include fruits from the current tree while ensuring the window contains fruits from no more than two different types. If the window contains more than two types, shrink it from the left until it satisfies the two-basket rule.

// Hint 2
// Use a hash map to keep track of the count of each fruit type in the current window. The hash map ensures you can quickly add or remove fruit types as the window expands or shrinks.






//Brute
class Solution {
    /* Function to find the maximum
    fruits the basket can have */
    totalFruits(fruits) {
        
        // Length of the input array
        let n = fruits.length;  
        
        /* Variable to store the 
        maximum length of substring*/
        let maxLen = 0;  
        
        /* Iterate through all possible 
        starting points of the substring*/
        for (let i = 0; i < n; i++) {
            
            /* Use Set to track
            different types of fruits*/
            let set = new Set();  
           
            for (let j = i; j < n; j++) {
                
                // Add fruit type to the set
                set.add(fruits[j]);  
                
                /* Check if the number of different
                fruits is within the allowed limit*/
                if (set.size <= 2) {
                    
                    /* Calculate the length 
                    of current substring*/
                    let len = j - i + 1;
  
                    maxLen = Math.max(maxLen, len);
                } else break;
            }
        }
        
        // Return the maximum length
        return maxLen;
    }
}

let input = [3, 3, 3, 1, 2, 1, 1, 2, 3, 3, 4];
let k = 2;

// Create an instance of Solution class
let sol = new Solution();

let len = sol.totalFruits(input);

// Print the result
console.log(`Maximum fruits in the basket is: ${len}`);

// Complexity Analysis: 
// Time Complexity:O(N2), where N is the size of the array. As for every element of the array the inner loop runs for N times. Ignore the contribution of set data structure in the time complexity as it takes O(log3), which can be considered as constant.

// Space Complexity: O(3) , as at most the set data structure is holding 3 elements.

// Better

class Solution {
    /* Function to find the maximum
    fruits the basket can have */
    totalFruits(fruits) {
        
        // Length of the input array
        let n = fruits.length;
        
        /* Variable to store the 
        maximum length of substring */
        let maxLen = 0;  
        
        /* Map to track the count of each
        fruit type in the current window */
        let mpp = new Map();
        
        // Pointers for the sliding window approach
        let l = 0, r = 0;
        
        while (r < n) {
            mpp.set(fruits[r], (mpp.get(fruits[r]) || 0) + 1);
            
            /* If number of different fruits exceeds
             2 shrink the window from the left */
            if (mpp.size > 2) {
                while (mpp.size > 2) {
                    mpp.set(fruits[l], mpp.get(fruits[l]) - 1);
                    if (mpp.get(fruits[l]) === 0) {
                        mpp.delete(fruits[l]);
                    }
                    l++;
                }
            }
            
            /* If number of different fruits 
            is at most 2, update maxLen */
            if (mpp.size <= 2) {
                maxLen = Math.max(maxLen, r - l + 1);
            }
            
            r++;
        }
        
        // Return the maximum fruit
        return maxLen;
    }
}

let input = [3, 3, 3, 1, 2, 1, 1, 2, 3, 3, 4];
    
// Create an instance of Solution class
let sol = new Solution();
    
let len = sol.totalFruits(input);
    
// Print the result
console.log(`Maximum fruits the basket can have: ${len}`);

// Complexity Analysis: 
// Time Complexity:O(2N), where N is the size of the array. As the other while loop runs for N time and the inner while loop runs for N time in total throghto the program. Ignore the contribution of map data structure in the time complexity as size of the map is extremely small.

// Space Complexity: O(3) , as at most the map data structure is holding 3 elements.



//Optimall

https://static.takeuforward.org/premium/Sliding%20Window%20and%202%20Pointer/Longest%20and%20Smallest%20Window%20Problems/Fruit%20Into%20Baskets/1.png-MZAMCzCy
https://static.takeuforward.org/premium/Sliding%20Window%20and%202%20Pointer/Longest%20and%20Smallest%20Window%20Problems/Fruit%20Into%20Baskets/2.png-dQtPzkc0
https://static.takeuforward.org/premium/Sliding%20Window%20and%202%20Pointer/Longest%20and%20Smallest%20Window%20Problems/Fruit%20Into%20Baskets/3.png-S2VYW8mR
https://static.takeuforward.org/premium/Sliding%20Window%20and%202%20Pointer/Longest%20and%20Smallest%20Window%20Problems/Fruit%20Into%20Baskets/4.png-i8AB24nw
https://static.takeuforward.org/premium/Sliding%20Window%20and%202%20Pointer/Longest%20and%20Smallest%20Window%20Problems/Fruit%20Into%20Baskets/5.png-V3Hz6CDg
https://static.takeuforward.org/premium/Sliding%20Window%20and%202%20Pointer/Longest%20and%20Smallest%20Window%20Problems/Fruit%20Into%20Baskets/6.png-0hlxF1Tp
https://static.takeuforward.org/premium/Sliding%20Window%20and%202%20Pointer/Longest%20and%20Smallest%20Window%20Problems/Fruit%20Into%20Baskets/7.png-jOQWUlwB
https://static.takeuforward.org/premium/Sliding%20Window%20and%202%20Pointer/Longest%20and%20Smallest%20Window%20Problems/Fruit%20Into%20Baskets/8.png-sPhwz30C
https://static.takeuforward.org/premium/Sliding%20Window%20and%202%20Pointer/Longest%20and%20Smallest%20Window%20Problems/Fruit%20Into%20Baskets/9.png-5G3vEhxm



class Solution {
    /* Function to find the maximum
    fruits the basket can have */
    totalFruits(fruits) {
        
        // Length of the input array
        let n = fruits.length;
        
        /* Variable to store the 
        maximum length of substring */
        let maxLen = 0;  
        
        /* Map to track the count of each
        fruit type in the current window */
        let mpp = new Map();
        
        // Pointers for the sliding window approach
        let l = 0, r = 0;
        
        while (r < n) {
            mpp.set(fruits[r], (mpp.get(fruits[r]) || 0) + 1);
            
            /* If number of different fruits exceeds
             2 shrink the window from the left */
            if (mpp.size > 2) {
                mpp.set(fruits[l], mpp.get(fruits[l]) - 1);
                if (mpp.get(fruits[l]) === 0) {
                    mpp.delete(fruits[l]);
                }
                l++;
            }
            
            /* If number of different fruits 
            is at most 2, update maxLen */
            if (mpp.size <= 2) {
                maxLen = Math.max(maxLen, r - l + 1);
            }
            
            r++;
        }
        
        // Return the maximum fruit
        return maxLen;
    }
}

let input = [3, 3, 3, 1, 2, 1, 1, 2, 3, 3, 4];
    
// Create an instance of Solution class
let sol = new Solution();
    
let len = sol.totalFruits(input);
    
// Print the result
console.log(`Maximum fruits the basket can have: ${len}`);



// Complexity Analysis: 
// Time Complexity:O(N), where N is the size of the array. As the while loop runs for N time only. Ignore the contribution of map data structure in the time complexity as size of the map is extremely small.

// Space Complexity: O(3) , as at most the map data structure is holding 3 elements.





