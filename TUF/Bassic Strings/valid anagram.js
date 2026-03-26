// Valid Anagram
// 100
// Easy
// Companies
// Given two strings s and t, return true if t is an anagram of s, and false otherwise.

// An Anagram is a word or phrase formed by rearranging the letters of a different word or phrase, typically using all the original letters exactly once.


// Examples:
// Input : s = "anagram" , t = "nagaram"

// Output : true

// Explanation : We can rearrange the characters of string s to get string t as frequency of all characters from both strings is same.

// Input : s = "dog" , t = "cat"

// Output : false

// Explanation : We cannot rearrange the characters of string s to get string t as frequency of all characters from both strings is not same.
class Solution {
    anagramStrings(s, t) {
        // If lengths are not equal, they cannot be anagrams
        if (s.length !== t.length) return false;

        // Sort both strings and compare
        return s.split('').sort().join('') === t.split('').sort().join('');
    }
}

const solution = new Solution();
const str1 = "INTEGER";
const str2 = "TEGERNI";
const result = solution.anagramStrings(str1, str2);
console.log(result ? "True" : "False");
