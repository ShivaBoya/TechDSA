// Shortest Word Distance II
// 100
// Medium
// Companies
// Hint
// IFQ
// Design a data structure that will be initialized with a string array, and then it should answer queries of the shortest distance between two different strings from the array.

// Implement the WordDistance class:

// WordDistance(String[] wordsDict) initializes the object with the strings array wordsDict.
// int shortest(String word1, String word2) returns the shortest distance between word1 and word2 in the array wordsDict.



// Examples:
// Input : ["WordDistance", "shortest", "shortest"]

// [[["practice", "makes", "perfect", "coding", "makes"]], ["coding", "practice"], ["makes", "coding"]]

// Output

// [null, 3, 1]

// Explanation

// WordDistance wordDistance = new WordDistance(["practice", "makes", "perfect", "coding", "makes"]);
// wordDistance.shortest("coding", "practice"); // return 3
// wordDistance.shortest("makes", "coding");  // return 1
// Input : ["WordDistance", "shortest", "shortest"]

// [[["practice", "makes", "perfect", "coding", "makes"]], ["coding", "perfect"], ["makes", "perfect"]]

// Output

// [null,1,1]

// Explanation

// WordDistance wordDistance = new WordDistance(["practice", "makes", "perfect", "coding", "makes"]);
// wordDistance.shortest("coding", "perfect"); // return 1
// wordDistance.shortest("makes", "perfect");  // return 1


// Constraints:
// 1 <= wordsDict.length <= 3 * 104
// 1 <= wordsDict[i].length <= 10
// wordsDict[i] consists of lowercase English letters.
// word1 and word2 are in wordsDict.
// word1 != word2
// At most 5000 calls will be made to shortest.

// Similar Problems

// Shortest Word Distance

// TUF Logo

// Shortest Word Distance III

// TUF Logo

// Reverse Words in a String II

// TUF Logo

// Strobogrammatic Number

// TUF Logo

// Hint 1
// Storing the positions of each word efficiently is key to making queries fast.

// Hint 2
// Instead of scanning the entire array for each query, you can store for every word a list of all its indices where it appears. When a query comes, you retrieve the two lists of indices and find the closest pair of indices between them.

//Brute Force
class WordDistance {
   constructor(wordsDict) {
        this.wordsDict = wordsDict;
    }
    shortest(word1, word2) {
        // Initialize minDistance to maximum integer value
        let minDistance = Number.MAX_SAFE_INTEGER;
        // Outer loop to find occurrences of word1
        for (let i = 0; i < this.wordsDict.length; i++) {
            if (this.wordsDict[i] === word1) {
                // Inner loop to find occurrences of word2
                for (let j = 0; j < this.wordsDict.length; j++) {
                    if (this.wordsDict[j] === word2) {
                        // Update minDistance with the smallest difference
                        minDistance = Math.min(minDistance, Math.abs(i - j));
                    }
                }
            }
        }
        return minDistance;
    }
}
const words = ["practice", "makes", "perfect", "coding", "makes"];
const obj = new WordDistance(words);
console.log(obj.shortest("practice", "coding")); 
console.log(obj.shortest("makes", "coding"));   


//Optimal Approach
https://static.takeuforward.org/premium///1.png-A84hkNFd
https://static.takeuforward.org/premium///2.png-P0hTTOIh
https://static.takeuforward.org/premium///3.png-Q3cgL2uO
https://static.takeuforward.org/premium///4.png-zfJ-Xkx9

class WordDistance {
    constructor(wordsDict) {
        this.mp = new Map(); 
        for(let i = 0; i < wordsDict.length; i++){
            if(!this.mp.has(wordsDict[i])) {
                this.mp.set(wordsDict[i], []); 
            }
            this.mp.get(wordsDict[i]).push(i); 
        }
    }
    shortest(word1, word2) {
        const wordIndex1 = this.mp.get(word1); 
        const wordIndex2 = this.mp.get(word2);
        
        let index1 = 0, index2 = 0, minDistance = Number.MAX_SAFE_INTEGER; 
        while(index1 < wordIndex1.length && index2 < wordIndex2.length){
            // Calculate absolute difference between current indices
            minDistance = Math.min(minDistance, Math.abs(wordIndex1[index1] - wordIndex2[index2]));
            
            /* Move the pointer of the smaller index 
              to reduce distance in next iteration */
            if(wordIndex1[index1] < wordIndex2[index2]){
                index1++;
            }
            else index2++;
        }
        return minDistance; 
    }
}
function main() {
    const wordsDict = ["practice", "makes", "perfect", "coding", "makes"];
    const wd = new WordDistance(wordsDict); 
    console.log(wd.shortest("practice", "coding")); 
    console.log(wd.shortest("makes", "coding"));    
}
main();
