// Alien Dictionary
// 100
// Hard
// Companies
// Hint
// IFQ
// Given a sorted dictionary of an alien language having N words and K starting alphabets of a standard dictionary. Find the order of characters in the alien language.

// There may be multiple valid orders for a particular test case, thus you may return any valid order as a string. The output will be True if the order returned by the function is correct, else False denoting an incorrect order.


// Examples:
// Input: N = 5, K = 4, dict = ["baa","abcd","abca","cab","cad"]



// Output: b d a c



// Explanation: 

// We will analyze every consecutive pair to find out the order of the characters.

// The pair “baa” and “abcd” suggests ‘b’ appears before ‘a’ in the alien dictionary.

// The pair “abcd” and “abca” suggests ‘d’ appears before ‘a’ in the alien dictionary.

// The pair “abca” and “cab” suggests ‘a’ appears before ‘c’ in the alien dictionary.

// The pair “cab” and “cad” suggests ‘b’ appears before ‘d’ in the alien dictionary.

// So, [‘b’, ‘d’, ‘a’, ‘c’] is a valid ordering.

// Input: N = 3, K = 3, dict = ["caa","aaa","aab"]



// Output: c a b



// Explanation: Similarly, if we analyze the consecutive pair 

// for this example, we will figure out [‘c’, ‘a’, ‘b’] is 

// a valid ordering.

// Input: N = 3, K = 3, dict = ["abc", "bca", "cab"]

// Output:
// b c a
// c b a
// a b c
// a c b

// Submit
// Constraints:
// 1 ≤ N, M ≤ 300
// 1 ≤ K ≤ 26
// 1 ≤ dict[i].length ≤ 50

// Similar Problems

// Hint 1
// Treat each character as a node in a directed graph. Compare adjacent words to determine the relative order of characters. If word1 and word2 differ at index i, create an edge: word1[i] → word2[i].

// Hint 2
// The graph forms a DAG (Directed Acyclic Graph). Use Kahn’s Algorithm (BFS) or DFS to determine a valid character order. If multiple valid orders exist, any valid topological sort is
https://static.takeuforward.org/premium/Graphs/Hard%20Problems/Alien%20Dictionary/Image_1-sRCWEc6Q
https://static.takeuforward.org/premium/Graphs/Hard%20Problems/Alien%20Dictionary/-SAsl4Ags


https://static.takeuforward.org/premium/Graphs/Hard%20Problems/Alien%20Dictionary/l1.drawio.png-jizloTBk
https://static.takeuforward.org/premium/Graphs/Hard%20Problems/Alien%20Dictionary/l2.drawio.png-7vO9W_6H
https://static.takeuforward.org/premium/Graphs/Hard%20Problems/Alien%20Dictionary/l3.drawio.png-tbdwYkjQ
https://static.takeuforward.org/premium/Graphs/Hard%20Problems/Alien%20Dictionary/l4.drawio.png-s4Hx8prO
https://static.takeuforward.org/premium/Graphs/Hard%20Problems/Alien%20Dictionary/l5.drawio.png-b4AmE6D1


class Solution {

    /* Function to return the topological
     sorting of given graph */
    topoSort(V, adj) {
        
        // To store the In-degrees of nodes
        let inDegree = new Array(V).fill(0);
        
        // Update the in-degrees of nodes
        for (let i = 0; i < V; i++) {
            
            for (let it of adj[i]) {
                // Update the in-degree
                inDegree[it]++;
            }
        }

        // To store the result
        let ans = [];
        
        // Queue to facilitate BFS
        let q = [];
        
        // Add the nodes with no in-degree to queue
        for (let i = 0; i < V; i++) {
            if (inDegree[i] == 0) q.push(i);
        }
        
        // Until the queue is empty
        while (q.length > 0) {
            
            // Get the node
            let node = q.shift();
            
            // Add it to the answer
            ans.push(node);
            
            // Traverse the neighbours
            for (let it of adj[node]) {
                
                // Decrement the in-degree
                inDegree[it]--;
                
                /* Add the node to queue if 
                its in-degree becomes zero */
                if (inDegree[it] == 0) q.push(it);
            }
        }
        
        // Return the result
        return ans;
    }
    
    /* Function to determine order of 
    letters based on alien dictionary */
    findOrder(dict, N, K) {
        
        // Initialise a graph of K nodes
        let adj = new Array(K).fill().map(() => []);
        
        // Compare the consecutive words
        for (let i = 0; i < N - 1; i++) {
            
            let s1 = dict[i];
            let s2 = dict[i + 1];
            let len = Math.min(s1.length, s2.length);
            
            /* Compare the pair of strings letter by 
            letter to identify the differentiating letter */
            for (let ptr = 0; ptr < len; ptr++) {
                
                // If the differentiating letter is found
                if (s1[ptr] != s2[ptr]) {
                    
                    // Add the edge to the graph
                    adj[s1.charCodeAt(ptr) - 'a'.charCodeAt(0)].push(s2.charCodeAt(ptr) - 'a'.charCodeAt(0));
                    break;
                }
            }
        }
        
        /* Get the topological sort 
        of the graph formed */
        let topo = this.topoSort(K, adj);
        
        // To store the answer
        let ans = '';
        
        for (let i = 0; i < K; i++) {
            // Add the letter to the result
            ans += String.fromCharCode('a'.charCodeAt(0) + topo[i]);
            ans += ' ';
        }
        
        // Return the answer
        return ans;
    }
}

// Example usage
const N = 5;
const K = 4;
const dict = [
    "baa", "abcd", "abca", "cab", "cad"
];

const sol = new Solution();
const ans = sol.findOrder(dict, N, K);

// Output
console.log("The order to characters as per alien dictionary is:", ans);



// Complexity Analysis:
// Time Complexity: O(K+N) (where K and N represents the number of nodes and edges in the given graph)

// Forming the graph takes O(N*len) time, where len is the average length of a word in the dictionary.
// Finding topological sort takes O(K+N) time.
// Space Complexity: O(K+N)

// Storing the graph takes O(N) space.
// Topological sorting algorithm uses extra O(K) computational space.
// Follow-up question for interview:

// When is the ordering of letters not possible:
// If every character matches and the largest word appears before the shortest word: For example, if “abcd” appears before “abc”, we can say the ordering is not possible.
// If there exists a cyclic dependency between the characters: For example, in the dictionary: dict: {“abc”, “bat”, “ade”} there exists a cyclic dependency between 'a' and 'b' because the dictionary states 'a' < 'b' < 'a', which is not possible.