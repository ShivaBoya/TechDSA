// f Else Adult Teen Problem
// 100
// Easy
// Companies
// Given an integer age, print on the screen:

// Adult if age >= 18
// Teen if age < 18
// Do not change the case of any letter in "Adult" and "Teen" while printing the answer.



// For printing use:-

// for C++ : cout << variable_name;
// for Java : System.out.print();
// for Python : print()
// for Javascript : console.log()

// Examples:
// Input: age = 19

// Output: Adult

// Explanation: age is greater than or equal to 18.

// Input: age = 7

// Output: Teen

// Explanation: age is less than 18.

// Input: age = 18

// Output:
// Adult
class Solution {
    isAdult(age) {
        if(age <= 18){
            console.log("Teen")
        }else{
            console.log("Adult")
        }
    }
}