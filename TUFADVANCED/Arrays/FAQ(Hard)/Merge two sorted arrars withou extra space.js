// Merge two sorted arrays without extra space
// 100
// Hard
// Companies
// Hint
// IFQ
// Given two integer arrays nums1 and nums2. Both arrays are sorted in non-decreasing order.



// Merge both the arrays into a single array sorted in non-decreasing order.

// The final sorted array should be stored inside the array nums1 and it should be done in-place.
// nums1 has a length of m + n, where the first m elements denote the elements of nums1 and rest are 0s.
// nums2 has a length of n.

// Examples:
// Input: nums1 = [-5, -2, 4, 5], nums2 = [-3, 1, 8]

// Output: [-5, -3, -2, 1, 4, 5, 8]

// Explanation: The merged array is: [-5, -3, -2, 1, 4, 5, 8], where [-5, -2, 4, 5] are from nums1 and [-3, 1, 8] are from nums2

// Input: nums1 = [0, 2, 7, 8], nums2 = [-7, -3, -1]

// Output: [-7, -3, -1, 0, 2, 7, 8]

// Explanation: The merged array is: [-7, -3, -1, 0, 2, 7, 8], where [0, 2, 7, 8] are from nums1 and [-7, -3, -1] are from nums2

// Input: nums1 = [1, 3, 5], nums2 = [2, 4, 6, 7]

// Output:
// [1, 2, 3, 4, 6, 5, 7]
// [1, 2, 3, 4, 5, 6, 7]
// [1, 2, 3, 5, 5, 6, 7]
// [7, 5, 6, 4, 3, 2, 1]

// Submit
// Constraints:
// n == nums2.length.
// m + n == nums1.length.
// 0 <= n, m <= 1000
// -104 <= nums1[i], nums2[i] <= 104
// Both nums1 and nums2 are sorted in non-decreasing order.

// Similar Problems

// Hint 1
// "Use three pointers: i = m - 1 (last valid element in nums1) j = n - 1 (last element in nums2) k = m + n - 1 (last index in nums1)"

// Hint 2
// "If nums1[i] > nums2[j], place nums1[i] at nums1[k]. Otherwise, place nums2[j] at nums1[k]. Move the pointer(s) accordingly."

class Solution {
    // Function to merge two sorted arrays nums1 and nums2
    merge(nums1, m, nums2, n) {
        
        // Declare a 3rd array and 2 pointers:
        let merged = new Array(m + n);
        let left = 0;
        let right = 0;
        let index = 0;

        /* Insert elements from nums1 and nums2 into
        merged array using left and right pointers */
        while (left < m && right < n) {
            if (nums1[left] <= nums2[right]) {
                merged[index++] = nums1[left++];
            } else {
                merged[index++] = nums2[right++];
            }
        }

        // If right pointer reaches the end of nums2:
        while (left < m) {
            merged[index++] = nums1[left++];
        }

        // If left pointer reaches the end of nums1:
        while (right < n) {
            merged[index++] = nums2[right++];
        }

        /* Copy elements from merged array
        array back to nums1 and nums2 */
        for (let i = 0; i < m + n; i++) {
            nums1[i] = merged[i];
        }
    }
}

// Main function to test the solution
let nums1 = [-5, -2, 4, 5, 0, 0, 0];
let nums2 = [-3, 1, 8];
let m = 4;
let n = 3;

// Create an instance of the Solution class
let sol = new Solution();

sol.merge(nums1, m, nums2, n);

// Output the merged arrays
console.log("The merged arrays is:");
console.log("nums1[] =", nums1);

// Approach
// Declare a third array, arr3[] of size n+m, and two pointers i.e. left and right, one pointing to the first index of arr1[] and the other pointing to the first index of arr2[].
// Now, if arr1[left] is less than arr2[right], insert the element arr1[left] into the third array and increase the left pointer by 1.
// If arr2[right] less than arr1[left], insert the element arr2[right] into the third array and increase the right pointer by 1.
// If arr1[left] is equal to arr2[right], insert any of the elements and increase that particular pointer by 1.
// If one of the pointers reaches the end, then only move the other pointer and insert the rest of the elements of that particular array into the third array i.e. arr3[].
// If we move the pointer like the above, will get the third array in the sorted order. Now, from sorted array arr3[], copy all the elements back to arr1[].
// Complexity Analysis 
// Time Complexity: O(N+M) + O(N+M), where N and M are the sizes of the given arrays. O(N+M) is for copying the elements from nums1[] and nums2[] to the third array. And another O(N+M) is for filling back nums1[].

// Space Complexity: O(N+M) for using an extra array of size N+M.

