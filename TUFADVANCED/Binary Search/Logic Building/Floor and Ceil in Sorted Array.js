// Floor and Ceil in Sorted Array
// 100
// Easy
// Companies
// Hint
// IFQ
// Given a sorted array nums and an integer x. Find the floor and ceil of x in nums. The floor of x is the largest element in the array which is smaller than or equal to x. The ceiling of x is the smallest element in the array greater than or equal to x. If no floor or ceil exists, output -1.


// Examples:
// Input : nums =[3, 4, 4, 7, 8, 10], x= 5

// Output: 4 7

// Explanation: The floor of 5 in the array is 4, and the ceiling of 5 in the array is 7.

// Input : nums =[3, 4, 4, 7, 8, 10], x= 8

// Output: 8 8

// Explanation: The floor of 8 in the array is 8, and the ceiling of 8 in the array is also 8.

// Input : nums = [2, 4, 6, 8, 10, 12, 14], x= 1

// Output:
// [2, 14]
// [-1, 2]
// [-1, 14]
// [2, -1]

// Submit
// Constraints:
//   1 <= nums.length <= 105 
//   0 < nums[i], x < 105 
//   nums is sorted in ascending order.

// Hint 1
// "Perform a binary search for x in the sorted array. During the search: If nums[mid]≤x, update the floor to nums[mid] and move right. If nums[mid]≥x, update the ceiling to nums[mid] and move left."

// Hint 2
// If x is smaller than the smallest element, the floor is −1. If x is larger than the largest element, the ceiling is −1.Floor and Ceil in Sorted Array
// 100
// Easy
// Companies
// Hint
// IFQ
// Given a sorted array nums and an integer x. Find the floor and ceil of x in nums. The floor of x is the largest element in the array which is smaller than or equal to x. The ceiling of x is the smallest element in the array greater than or equal to x. If no floor or ceil exists, output -1.


// Examples:
// Input : nums =[3, 4, 4, 7, 8, 10], x= 5

// Output: 4 7

// Explanation: The floor of 5 in the array is 4, and the ceiling of 5 in the array is 7.

// Input : nums =[3, 4, 4, 7, 8, 10], x= 8

// Output: 8 8

// Explanation: The floor of 8 in the array is 8, and the ceiling of 8 in the array is also 8.

// Input : nums = [2, 4, 6, 8, 10, 12, 14], x= 1

// Output:
// [2, 14]
// [-1, 2]
// [-1, 14]
// [2, -1]

// Submit
// Constraints:
//   1 <= nums.length <= 105 
//   0 < nums[i], x < 105 
//   nums is sorted in ascending order.

// Hint 1
// "Perform a binary search for x in the sorted array. During the search: If nums[mid]≤x, update the floor to nums[mid] and move right. If nums[mid]≥x, update the ceiling to nums[mid] and move left."

// Hint 2
// If x is smaller than the smallest element, the floor is −1. If x is larger than the largest element, the ceiling is −1.

//Brute
class Solution {
    getFloorAndCeil(nums, x) {
        let floor = -1, ceil = -1;
        for (let num of nums) {
            if (num <= x && num > floor) floor = num;
            if (num >= x && (ceil === -1 || num < ceil)) ceil = num;
        }
        return [floor, ceil];
    }
}

// Driver code
const nums = [3, 4, 4, 7, 8, 10];
const x = 5;
const sol = new Solution();
const res = sol.getFloorAndCeil(nums, x);
console.log(res[0], res[1]);


//Optimal
https://static.takeuforward.org/premium/Binary%20Search/Logic%20Building/Floor%20and%20Ceil%20in%20Sorted%20Array/1.png-Dl4-gT8e
https://static.takeuforward.org/premium/Binary%20Search/Logic%20Building/Floor%20and%20Ceil%20in%20Sorted%20Array/2.png-3HQ-qwMg
https://static.takeuforward.org/premium/Binary%20Search/Logic%20Building/Floor%20and%20Ceil%20in%20Sorted%20Array/3.png-emOwUc2c
https://static.takeuforward.org/premium/Binary%20Search/Logic%20Building/Floor%20and%20Ceil%20in%20Sorted%20Array/4.png-zScC7yYl


class Solution {
    // Helper function to find the floor of x
    findFloor(nums, n, x) {
        let low = 0, high = n - 1;
        let ans = -1;

        // Perform binary search to find the floor value
        while (low <= high) {
            let mid = Math.floor((low + high) / 2);

            /*Check if mid element lesser than 
			      or equal to x, if it is update ans 
		        and eliminate the left half */
            if (nums[mid] <= x) {
                ans = nums[mid];  
                low = mid + 1;    
            } 
            else {
                high = mid - 1;
            }
        }
        return ans; 
    }

    // Helper function to find the ceil of x
    findCeil(nums, n, x) {
        let low = 0, high = n - 1;
        let ans = -1;

        //Perform binary search to find the ceil value
        while (low <= high) {
            let mid = Math.floor((low + high) / 2);

            /*Check if mid element greater than 
			      or equal to x, if it is update ans 
		        and eliminate the left half */
            if (nums[mid] >= x) {
                ans = nums[mid];  
                high = mid - 1;  
            }
            else {
                low = mid + 1;
            }
        }
        return ans;  
    }

    // Function to find both floor and ceil of x 
        getFloorAndCeil(nums, x) {
        let n = nums.length;  

        /* Function call to find the floor 
		    value using helper functions*/
        let floor = this.findFloor(nums, n, x);

        /* Function call to find the ceil 
		    value using helper functions*/
        let ceil = this.findCeil(nums, n, x);

        return [floor, ceil]; 
    }
}

let nums = [3, 4, 4, 7, 8, 10];
let x = 5;

// Create an instance of the Solution class
let sol = new Solution();

// Function call to get floor and ceil
let result = sol.getFloorAndCeil(nums, x);

console.log("The floor and ceil are:", result[0], result[1]);
