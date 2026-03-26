// Floyd warshall algorithm
// 100
// Hard
// Companies
// Hint
// IFQ
// Given a graph of V vertices numbered from 0 to V-1. Find the shortest distances between every pair of vertices in a given edge-weighted directed graph. The graph is represented as an adjacency matrix of size n x n. Matrix[i][j] denotes the weight of the edge from i to j. If matrix[i][j]=-1, it means there is no edge from i to j.


// Examples:
// Input: matrix = [[0, 2, -1, -1],[1, 0, 3, -1],[-1, -1, 0, 1],[3, 5, 4, 0]]

// Output: [[0, 2, 5, 6], [1, 0, 3, 4], [4, 6, 0, 1], [3, 5, 4, 0]] 

// Explanation: matrix[0][0] is storing the distance from vertex 0 to vertex 0, the distance from vertex 0 to vertex 1 is 2 and so on.

// Input: matrix = [[0,25],[-1,0]]

// Output: [[0, 25],[-1, 0]]

// Explanation: The matrix already contains the shortest distance.

// Input: matrix = [[0,1,43],[1,0,6],[-1,-1,0]]

// Output:
// [[0, 1, 43], [1, 0, 6], [-1, -1, 0]]
// [[0, 1, 43], [1, 0, 6], [13, -1, 0]]
// [[0, 1, 7], [1, 0, 6], [-1, -1, 0]]
// [[0, 1, 13], [1, 0, 6], [-1, -1, 0]]

// Submit
// Constraints:
// 1 <= n <= 100
// -1 <= matrix[ i ][ j ] <= 1000

// Similar Problems

// Hint 1
// " Initialize a dist[][] matrix: If matrix[i][j] != -1, set dist[i][j] = matrix[i][j]. If i == j, set dist[i][i] = 0. If matrix[i][j] == -1, set dist[i][j] = ∞ (indicating no direct path)."

// Hint 2
// "Run three nested loops (O(V³)): Use each vertex k as an intermediate node and check if going through k provides a shorter path and Detect negative weight cycles."


https://static.takeuforward.org/premium/Graphs/Shortest%20Path%20Algorithms/Floyd%20warshall%20algorithm/floyd-illus-n8Z_uVKG


https://static.takeuforward.org/premium/Graphs/Shortest%20Path%20Algorithms/Floyd%20warshall%20algorithm/-9bXSK85v

//Dry run
https://static.takeuforward.org/premium/Graphs/Shortest%20Path%20Algorithms/Floyd%20warshall%20algorithm/dfasd-qce99zgd



class Solution {
    /* Function to find the shortest distance 
    between every pair of vertices. */
    shortest_distance(matrix) {
        
        // Getting the number of nodes
        let n = matrix.length;
        
        // For each intermediate node k
        for (let k = 0; k < n; k++) {
            
            // Check for every (i, j) pair of nodes
            for (let i = 0; i < n; i++) {
                for (let j = 0; j < n; j++) {
                    
                    /* If k is not an intermediate 
                    node, skip the iteration */
                    if (matrix[i][k] === -1 || matrix[k][j] === -1)
                        continue;
                    
                    /* If no direct edge from 
                    i to v is present */
                    if (matrix[i][j] === -1) {
                        
                        // Update the distance
                        matrix[i][j] = matrix[i][k] + matrix[k][j];
                    }
                    
                    /* Else update the distance to 
                    minimum of both paths */
                    else {
                        matrix[i][j] = 
                        Math.min(matrix[i][j], matrix[i][k] + matrix[k][j]);
                    }
                }
            }
        }
    }
}

// Example usage
let matrix = [
    [0, 2, -1, -1],
    [1, 0, 3, -1],
    [-1, -1, 0, -1],
    [3, 5, 4, 0]
];

// Creating an instance of 
// Solution class
let sol = new Solution();

// Function to find the shortest distance 
// between every pair of vertices.
sol.shortest_distance(matrix);

// Output
console.log("The shortest distance matrix is:");
matrix.forEach(row => console.log(row.join(" ")));



// Complexity Analysis:
// Time Complexity: O(N3) (where N repesents the number of nodes in graph) Because of three nested loops.

// Space Complexity: O(N2) The algorithm uses a space of O(N2) to store shortest distance between every pair of nodes possible.