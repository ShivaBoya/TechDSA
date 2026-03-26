// Book Allocation Problem
// 100
// Hard
// Companies
// Hint
// IFQ
// Given an array nums of n integers, where nums[i] represents the number of pages in the i-th book, and an integer m representing the number of students, allocate all the books to the students so that each student gets at least one book, each book is allocated to only one student, and the allocation is contiguous.



// Allocate the books to m students in such a way that the maximum number of pages assigned to a student is minimized. If the allocation of books is not possible, return -1.


// Examples:
// Input: nums = [12, 34, 67, 90], m=2

// Output: 113

// Explanation: The allocation of books will be 12, 34, 67 | 90. One student will get the first 3 books and the other will get the last one.

// Input: nums = [25, 46, 28, 49, 24], m=4

// Output: 71

// Explanation: The allocation of books will be 25, 46 | 28 | 49 | 24.

// Input: nums = [15, 17, 20], m=2

// Output:
// -1
// 32
// 31
// 33

// Submit
// Constraints:
//   1 <= n, m <= 104
//   1 <= nums[i] <= 105

// Similar Problems

// Hint 1
// Perform binary search to find the smallest feasible value of the maximum pages a student can be allocated.

// Hint 2
// "To check if a given maximum mid pages is feasible: Traverse the array and allocate books to students while keeping the sum of pages for each student ≤mid. If more than m students are required, mid is not feasible, and a higher maximum needs to be considered. Otherwise, mid is feasible."




//Linear search


class Solution {
    /* Function to count the number of 
    students required given the maximum 
    pages each student can read */
    countStudents(nums, pages) {
        // Size of array
        let n = nums.length;
        
        let students = 1;
        let pagesStudent = 0;
        
        for (let i = 0; i < n; i++) {
            if (pagesStudent + nums[i] <= pages) {
                // Add pages to current student
                pagesStudent += nums[i];
            } else {
                // Add pages to next student
                students++;
                pagesStudent = nums[i];
            }
        }
        return students;
    }

    /* Function to allocate the book to ‘m’ 
    students such that the maximum number 
    of pages assigned to a student is minimum */
    findPages(nums, m) {
        // Size of array
        let n = nums.length;
        
        // Book allocation impossible
        if (m > n) return -1;

        let low = Math.max(...nums);
        let high = nums.reduce((a, b) => a + b, 0);

        // Linear search for minimum maximum pages
        for (let pages = low; pages <= high; pages++) {
            if (this.countStudents(nums, pages) === m) {
                return pages;
            }
        }
        return low;
    }
}

function main() {
    let nums = [25, 46, 28, 49, 24];
    let m = 4;

    // Create an instance of the Solution class
    let sol = new Solution();

    let ans = sol.findPages(nums, m);

    // Output the result
    console.log("The answer is:", ans);
}

// Call the main function
main();


//Binary search
https://static.takeuforward.org/premium/Binary%20Search/FAQs/Book%20Allocation%20Problem/1.png-xM_d5nlk

https://static.takeuforward.org/premium/Binary%20Search/FAQs/Book%20Allocation%20Problem/2.png-0uGe8cKH
https://static.takeuforward.org/premium/Binary%20Search/FAQs/Book%20Allocation%20Problem/3.png-5aS4Eu5g


class Solution {
    /* Function to count the number of 
    students required given the maximum 
    pages each student can read */
    countStudents(nums, pages) {
        // Size of array
        let n = nums.length;
        
        let students = 1;
        let pagesStudent = 0;
        
        for (let i = 0; i < n; i++) {
            if (pagesStudent + nums[i] <= pages) {
                // Add pages to current student
                pagesStudent += nums[i];
            } else {
                // Add pages to next student
                students++;
                pagesStudent = nums[i];
            }
        }
        return students;
    }

    /* Function to allocate the book to ‘m’ 
    students such that the maximum number 
    of pages assigned to a student is minimum */
    findPages(nums, m) {
        // Size of array
        let n = nums.length;
        
        // Book allocation impossible
        if (m > n) return -1;

        let low = Math.max(...nums);
        let high = nums.reduce((a, b) => a + b, 0);

        // Binary search for minimum maximum pages
        while (low <= high) {
            var mid = Math.floor((low + high) / 2);
            var students = this.countStudents(nums, mid);
            if (students > m) {
                low = mid + 1;
            } else {
                high = mid - 1;
            }
        }
        return low;
    }
}

function main() {
    let nums = [25, 46, 28, 49, 24];
    let m = 4;

    // Create an instance of the Solution class
    let sol = new Solution();

    let ans = sol.findPages(nums, m);

    // Output the result
    console.log("The answer is:", ans);
}

// Call the main function
main();
