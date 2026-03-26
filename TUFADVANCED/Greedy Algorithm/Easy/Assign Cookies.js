// Assign Cookies
// 100
// Easy
// Companies
// Hint
// IFQ
// Consider a scenario where a teacher wants to distribute cookies to students, with each student receiving at most one cookie.



// Given two arrays, Student and Cookie, the ith value in the Student array describes the minimum size of cookie that the ith student can be assigned. The jth value in the Cookie array represents the size of the jth cookie. If Cookie[j] >= Student[i], the jth cookie can be assigned to the ith student. Maximize the number of students assigned with cookies and output the maximum number.


// Examples:
// Input : Student = [1, 2, 3] , Cookie = [1, 1]

// Output :1

// Explanation : You have 3 students and 2 cookies.

// The minimum size of cookies required for students are 1 , 2 ,3.

// You have 2 cookies both of size 1, So you can assign the cookie only to student having minimum cookie size 1.

// So your answer is 1.

// Input : Student = [1, 2] , Cookie = [1, 2, 3]

// Output : 2

// Explanation : You have 2 students and 3 cookies.

// The minimum size of cookies required for students are 1 , 2.

// You have 3 cookies and their sizes are big enough to assign cookies to all students.

// So your answer is 2.

// Input : Student = [4, 5, 1] , Cookie = [6, 4, 2]

// Output:
// 1
// 2
// 3
// 4

// Submit
// Constraints:
// 1 <= Student.length <= 3*104
// 0 <= Cookie.length <= 3*104
// 1 <= Student[i] , Cookie[j] <= 231 - 1

// Hint 1
// Use one pointer to traverse the Student array and another to traverse the Cookie array. If the current cookie satisfies the current student (i.e., Cookie[j] >= Student[i]), assign the cookie to the student and move both pointers forward.

// Hint 2
// The goal is to assign the smallest cookie possible to each student that can satisfy their requirement. This greedy approach minimizes wasted resources and ensures that more students can be assigned cookies.
https://static.takeuforward.org/premium/Greedy%20Algorithms/Easy/Assign%20Cookies/1.png-ABvZKrjc
https://static.takeuforward.org/premium/Greedy%20Algorithms/Easy/Assign%20Cookies/2.png-WfPkOGJF
https://static.takeuforward.org/premium/Greedy%20Algorithms/Easy/Assign%20Cookies/3.png-8HikkBRj
https://static.takeuforward.org/premium/Greedy%20Algorithms/Easy/Assign%20Cookies/4.png-vV3arC4H
https://static.takeuforward.org/premium/Greedy%20Algorithms/Easy/Assign%20Cookies/5.png-KiGM6M1_
https://static.takeuforward.org/premium/Greedy%20Algorithms/Easy/Assign%20Cookies/6.png-JikfkTwE


class Solution {
    findMaximumCookieStudents(Student, Cookie) {
        let n = Student.length;
        let m = Cookie.length;
        // Pointers
        let l = 0, r = 0;
        // Sorting of arrays
        Student.sort((a, b) => a - b);
        Cookie.sort((a, b) => a - b);

        // Traverse through both arrays
        while (l < n && r < m) {
            /*If the current cookie can satisfy 
            the current student, move to the 
            next student*/
            if (Cookie[r] >= Student[l]) {
                l++;
            }
            // Move to next cookie
            r++;
        }
        // Return number of students
        return l; 
    }
}

// Example input
const Student = [1, 2];
const Cookie = [1, 2, 3];

// Create a Solution object
const solution = new Solution();

// Call the findMaximumCookieStudents function
const result = solution.findMaximumCookieStudents(Student, Cookie);

// Output the result
console.log("Number of students satisfied:", result);


// Complexity Analysis
// Time Complexity: O(N logN + M logM + M) where N is the length of the student array, and M is the length of the cookies array. Sorting the student array takes O(N logN) time, and sorting the cookies array takes O(M logM) time.
// After sorting, we iterate through the arrays up to M times, where M is the number of cookies. Each student and each cookie is considered at most once, making the time complexity of this iteration linear, which is O(M). Therefore, the total time complexity is O(N logN + M logM + M).

// Space Complexity: O(1) no extra space used.