// Find the city with the smallest number of neighbors
// 100
// Hard
// Companies
// Hint
// IFQ
// There are n cities numbered from 0 to n-1. Given the array edges where edges[i] = [fromi, toi,weighti] represents a bidirectional and weighted edge between cities fromi and toi, and given the integer distance Threshold. Find out a city with the smallest number of cities that are reachable through some path and whose distance is at most Threshold Distance.



// If there are multiple such cities, our answer will be the city with the greatest number.


// Examples:
https://static.takeuforward.org/content/ProblemSetter-3lnXghBY

// Input : N=4, M=4, edges = [[0,1,3],[1,2,1],[1,3,4],[2,3,1]], distanceThreshold = 4



// Output: 3



// Explanation: 

// The adjacent cities for each city at a distanceThreshold are =

// City 0 →[City 1, City 2]

// City 1 →[City 0, City 2, City 3]

// City 2 →[City 0, City 1, City 3]

// City 3 →[City 1, City 2]

// Here, City 0 and City 3 have a minimum number of cities 

// i.e. 2 within distanceThreshold. So, the result will be the 

// city with the largest number. So, the answer is City 3.

https://static.takeuforward.org/content/ProblemSetter-NA0WoMB8

// Input : N=3, M=2, edges = [[0,1,1],[0,2,3]], distanceThreshold = 2



// Output: 2



// Explanation: 

// City 0 -> City 1,

// City 1 → City 0,

// City 2 → no City

// Hence, 2 is the answer.

// Input: N = 3, M = 3, edges = [[0,1,2],[1,2,1],[0,2,4]], distanceThreshold = 2

// Output:
// 2
// 1
// 3
// 4

// Submit
// Constraints:
// 1 ≤ n ≤ 100
// 1 <= m <= n*(n-1)/2
// length(edges[i]) == 3
// 0 <= fromi < toi < n
// 1 <= weighti , distanceThreshold <= 104
// All pairs (fromi, toi) are distinct

// Hint 1
// Construct an adjacency matrix dist[][] and Run Floyd-Warshall Algorithm (O(n³)) to compute the shortest distance between all pairs of cities.

// Hint 2
// For each city, count the number of reachable cities within the given Threshold distance. Identify the city with the fewest reachable cities. If there’s a tie, return the city with the highest index.

https://static.takeuforward.org/premium/Graphs/Shortest%20Path%20Algorithms/Find%20the%20city%20with%20the%20smallest%20number%20of%20neighbors/m1.drawio.png-ZoDl8Vgo
https://static.takeuforward.org/premium/Graphs/Shortest%20Path%20Algorithms/Find%20the%20city%20with%20the%20smallest%20number%20of%20neighbors/m3.drawio.png-_sEP2ncf
https://static.takeuforward.org/premium/Graphs/Shortest%20Path%20Algorithms/Find%20the%20city%20with%20the%20smallest%20number%20of%20neighbors/m4.drawio.png--zI2ArP-
https://static.takeuforward.org/premium/Graphs/Shortest%20Path%20Algorithms/Find%20the%20city%20with%20the%20smallest%20number%20of%20neighbors/m4.drawio%20(1).png-z9D5IquE


class Solution {
    /* Function to find the city with 
    the smallest number of neighbors. */
    findCity(n, m, edges, distanceThreshold) {
        
        // Adjacency matrix to store the graph
        let adjMat = Array.from({ length: n }, () => Array(n).fill(1e9));
        
        // Filling up the adjacency matrix
        for (let it of edges) {
            adjMat[it[0]][it[1]] = it[2];
            adjMat[it[1]][it[0]] = it[2];
        }
        
        // Applying Floyd Warshall Algorithm
        
        // For intermediate node k
        for (let k = 0; k < n; k++) {
            
            // node i ---> node j
            for (let i = 0; i < n; i++) {
                for (let j = 0; j < n; j++) {
                    adjMat[i][j] = 
                        Math.min(adjMat[i][j], 
                            adjMat[i][k] + adjMat[k][j]
                        );
                }
            }
        }
        
        // To store the minimum count of neighbors 
        let minCount = 1e9;
        
        /* To store the answer (city having 
        smallest number of neighbors) */
        let ans;
        
        // Check every city
        for (let i = 0; i < n; i++) {
            
            /* To count the neighbors of given city 
            having distance lesser than threshold */
            let count = 0;

            // City i ---> City j
            for (let j = 0; j < n; j++) {
                
                /* If the distance to reach city j from 
                city i is less than threshold */
                if (i !== j && adjMat[i][j] <= distanceThreshold) {
                    
                    // Increment count
                    count++;
                }
            }
            
            // if current count is less than minimum count
            if (count < minCount) {
                
                // Update minimum count
                minCount = count;
                
                // Store the answer
                ans = i;
            }
            
            /* Else if current count is 
            equal to minimum count */
            else if (count === minCount) {
                
                /* Update the answer (to store 
                city with greater number) */
                ans = i;
            }
        }
        
        // Return the resulting city as answer
        return ans;
    }
}

// Main function to test the solution
const main = () => {
    const N = 4, M = 4;
    const edges = [
        [0, 1, 3], [1, 2, 1],
        [1, 3, 4], [2, 3, 1]
    ];
    const distanceThreshold = 4;
    
    /* Creating an instance of 
    Solution class */
    const sol = new Solution();
    
    /* Function to find the city with 
    the smallest number of neighbors. */
    const ans = sol.findCity(N, M, edges, distanceThreshold);
    
    // Output
    console.log("The city with smallest number of neighbors (with given threshold) is:", ans);
};

main();




// Complexity Analysis:
// Time Complexity: O(N3) (where N is the number of nodes(cities) in graph)

// The Floyd Warshall algorithm takes O(N3) time to compute shortest distance between every pair of nodes.
// Finding the city having smallest number of neighbors takes O(N2) time.
// Space Complexity: O(N2)
// The only space used is for the distance matrix taking O(N2) space and for a couple of variables taking O(1) space.