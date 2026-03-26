// Union of two sorted arrays
// 100
// Easy
// Companies
// Hint
// IFQ
// Given two sorted arrays nums1 and nums2, return an array that contains the union of these two arrays. The elements in the union must be in ascending order.



// The union of two arrays is an array where all values are distinct and are present in either the first array, the second array, or both.


// Examples:
// Input: nums1 = [1, 2, 3, 4, 5], nums2 = [1, 2, 7]

// Output: [1, 2, 3, 4, 5, 7]

// Explanation: The elements 1, 2 are common to both, 3, 4, 5 are from nums1 and 7 is from nums2

// Input: nums1 = [3, 4, 6, 7, 9, 9], nums2 = [1, 5, 7, 8, 8]

// Output: [1, 3, 4, 5, 6, 7, 8, 9]

// Explanation: The element 7 is common to both, 3, 4, 6, 9 are from nums1 and 1, 5, 8 is from nums2

// Input: nums1 = [3, 4, 4, 4], nums2 = [6, 7, 7]

// Output:
// [3, 4, 6, 7, 7]
// [3, 4, 6, 7]
// [3, 4, 4, 4, 6, 7, 7]
// [3 ,6, 4, 7]

// Submit
// Constraints:
// 1 <= nums1.length, nums2.length <= 1000
// -104 <= nums1[i] , nums2[i] <= 104
// Both nums1 and nums2 are sorted in non-decreasing order

// Hint 1
// Utilize two pointers to traverse the sorted arrays simultaneously. This helps efficiently handle duplicates and maintain ascending order.

// Hint 2
// Since both arrays are sorted, you can skip elements that are equal to the last added element in the union array.

class Solution {
    unionArray(nums1, nums2) {
        // Using Set for storing unique elements
        let set = new Set();
        let union = [];

        // Insert all elements of nums1 into the set
        for (let num of nums1) {
            set.add(num);
        }

        // Insert all elements of nums2 into the set
        for (let num of nums2) {
            set.add(num);
        }

        /* Convert the set to an array and sort
        it to get the union in ascending order */
        union = Array.from(set).sort((a, b) => a - b);

        return union;
    }
}

// Main function to test the Solution class
const nums1 = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
const nums2 = [2, 3, 4, 4, 5, 11, 12];

// Create an instance of the Solution class
const finder = new Solution();

/* Get the union of nums1 and
nums2 using the class method*/
const union = finder.unionArray(nums1, nums2);

console.log("Union of nums1 and nums2 is:");
console.log(union.join(" "));

// Approach:
// Declare a set s to store all the unique elements and a vector or list union to store the final answer.
// Iterate through nums1 and nums 2 to store the elements in the set.
// Now, iterate in the set and copy all the elements of the set to the answer vector and return it.