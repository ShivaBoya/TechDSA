// Intersection of two sorted arrays
// 100
// Easy
// Companies
// Hint
// IFQ
// Given two sorted arrays, nums1 and nums2, return an array containing the intersection of these two arrays. Each element in the result must appear as many times as it appears in both arrays.



// The intersection of two arrays is an array where all values are present in both arrays.


// Examples:
// Input: nums1 = [1, 2, 2, 3, 5], nums2 = [1, 2, 7]

// Output: [1, 2]

// Explanation: The elements 1, 2 are the only elements present in both nums1 and nums2

// Input: nums1 = [1, 2, 2, 3], nums2 = [4, 5, 7]

// Output: []

// Explanation: No elements appear in both nums1 and nums2

// Input: nums1 = [-45, -45, 0, 0, 2], nums2 = [-50, -45, 0, 0, 5, 7]

// Output:
// [-50, -45, 0, 2, 5, 7]
// [-45, 0]
// [0, 0, -45]
// [-45, 0, 0]

// Submit
// Constraints:
// 1 <= nums1.length, nums2.length <= 1000
// -104 <= nums1[i], nums2[i] <= 104
// Both nums1 and nums2 are sorted in non-decreasing order.

// Hint 1
// Use two pointers to traverse both arrays simultaneously. This helps efficiently find common elements since both arrays are sorted.Add an element to the intersection only if it is present in both arrays at the same index of the pointers.

// Hint 2
// If duplicates are not allowed in the result, skip consecutive duplicate elements in either array during traversal.

class Solution {
    //Function to find intersection of two sorted arrays
    intersectionArray(nums1, nums2) {
        let ansList = [];
        let visited = new Array(nums2.length).fill(0);
        let i = 0, j = 0;

        while (i < nums1.length) {
            while (j < nums2.length) {

               /*If nums1[i] is equal to nums2[j] and nums2[j]
                is not visited then add nums2[j] in ans.*/
                if (nums1[i] === nums2[j] && visited[j] === 0) {
                    ansList.push(nums2[j]);
                    visited[j] = 1;
                    break;
                } 
                //If nums2[j] is greater than nums1[i], break out of loop
                else if (nums2[j] > nums1[i]) {
                    break;
                }
                j++;
            }
            i++;
        }
        //Return the final ans
        return ansList;
    }

    main() {
        const nums1 = [1, 2, 3, 3, 4, 5, 6, 7];
        const nums2 = [3, 3, 4, 4, 5, 8];

        // Create an instance of the Solution class
        const finder = new Solution();

        // Get intersection of nums1 and nums2 using class method
        const ans = finder.intersectionArrays(nums1, nums2);

        console.log("Intersection of nums1 and nums2 is:");
        console.log(ans);
    }
}

// Execute main function
new Solution().main();


// Approach 
// Create an array called visited of the same size as nums2 to keep track of elements that have already been checked in nums2.
// Iterate through loop (let's call the loop variable i) to go through each element in nums1.
// For each element in nums1, use another for loop (let's call the loop variable j) to iterate through nums2.
// For each element nums1[i], check if it is equal to nums2[j] and also ensure visited[j] is 0 (meaning this element of nums2 has not been visited yet).
// If both conditions are met, add nums1[i] to the result array ans and mark visited[j] as 1 to indicate that nums2[j] has been processed.
// Repeat the above steps until all elements in nums1 have been compared with all elements in nums2.
