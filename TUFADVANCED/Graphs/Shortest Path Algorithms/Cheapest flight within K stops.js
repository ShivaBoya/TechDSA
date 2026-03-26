// Cheapest flight within K stops
// 100
// Hard
// Companies
// Hint
// IFQ
// There are n cities and m edges connected by some number of flights. Given an array of flights where flights[i] = [ fromi, toi, pricei] indicates that there is a flight from city fromi to city to with cost price. Given three integers src, dst, and k, and return the cheapest price from src to dst with at most k stops. If there is no such route, return -1.


// Examples:


https://static.takeuforward.org/content/ProblemSetter-lTPXKKMA

// Input: n = 4, flights = [[0,1,100],[1,2,100],[2,0,100],[1,3,600],[2,3,200]], src = 0, dst = 3, k = 1

// Output: 700

// Explanation: The optimal path with at most 1 stops from city 0 to 3 is marked in red and has cost 100 + 600 = 700.

// Note that the path through cities [0,1,2,3] is cheaper but is invalid because it uses 2 stops.


https://static.takeuforward.org/content/ProblemSetter-CIPwuM01


// Input: n = 3, flights = [[0,1,100],[1,2,100],[0,2,500]], src = 0, dst = 2, k = 1

// Output: 200

// Explanation:The optimal path with at most 1 stops from city 0 to 2 is marked in red and has cost 100 + 100 = 200.

// Input: n = 3, flights = [[0, 1, 100], [1, 2, 100], [0, 2, 500]], src = 0, dst = 2, k = 0 

// Output:
// 600
// 700
// 200
// 500

// Submit
// Constraints:
//   1 <= n <= 100
//   0 <= flights.length <= (n * (n - 1) / 2)
//    flights[i].length == 3
//   0 <= fromi, toi < n
//   fromi != toi
//   1 <= pricei <= 104
//   There will not be any multiple flights between the two cities.
//   0 <= src, dst, k < n

// Similar Problems

// Hint 1
// Since we must limit the number of stops (k), a BFS-like approach with a priority queue (similar to Dijkstra’s) is ideal. Instead of using a standard dist[] array (which tracks the shortest path without considering stops), we use a tuple (cost, node, stops) in a min-heap (priority queue).

// Hint 2
// If we reach dst within k+1 levels (since k refers to intermediate stops, not total edges), return the cost.

https://static.takeuforward.org/premium/Graphs/Shortest%20Path%20Algorithms/Cheapest%20flight%20within%20K%20stops/1.drawio%20(1).png-vNw7H75w
https://static.takeuforward.org/premium/Graphs/Shortest%20Path%20Algorithms/Cheapest%20flight%20within%20K%20stops/2.drawio%20(1).png-88DXbvU3
https://static.takeuforward.org/premium/Graphs/Shortest%20Path%20Algorithms/Cheapest%20flight%20within%20K%20stops/3.drawio%20(1).png-pZZdyKp0
https://static.takeuforward.org/premium/Graphs/Shortest%20Path%20Algorithms/Cheapest%20flight%20within%20K%20stops/4.drawio%20(1).png-JJ0SIZvT


class Solution {
    
    /* Function to find the cheapest price 
    from src to dst with at most k stops */
    CheapestFlight(n, flights, src, dst, k) {
        
        // To store the graph
        let adj = Array.from(
            { length: n }, 
            () => []
        );
        
        // Adding edges to the graph
        for (let flight of flights) {
            adj[flight[0]].push([flight[1], flight[2]]);
        }
        
        // To store minimum distance
        let minDist = new Array(n).fill(Infinity);
        
        /* Queue storing the elements of 
        the form {stops, {node, dist}} */
        let q = [[0, src, 0]];
        
        // Until the queue is empty
        while (q.length > 0) {
            
            // Get the element from the queue
            let [stops, node, dist] = q.shift();
            
            /* If the number of stops taken exceed k,
            skip and move to the next element */
            if (stops > k) continue;
            
            // Traverse all the neighbors
            for (let [adjNode, edgeWt] of adj[node]) {
                
                /* If the tentative distance to 
                reach adjacent node is smaller 
                than the known distance and number 
                of stops doesn't exceed k */
                if (dist + edgeWt < minDist[adjNode] && 
                    stops <= k) {
                    
                    // Update the known distance
                    minDist[adjNode] = dist + edgeWt;
                    
                    // Add the new element to the queue
                    q.push([stops + 1, adjNode, dist + edgeWt]);
                }
            }
        }
        
        // If the destination is unreachable, return -1
        if (minDist[dst] === Infinity) 
            return -1;
        
        // Otherwise, return the result
        return minDist[dst];
    }
}

// Test case
const n = 4;
const flights = [
    [0, 1, 100],
    [1, 2, 100],
    [2, 0, 100],
    [1, 3, 600],
    [2, 3, 200]
];
const src = 0, dst = 3, k = 1;

// Creating an instance of Solution class
const sol = new Solution();

// Function call to determine cheapest flight from source to destination within K stops
const ans = sol.CheapestFLight(n, flights, src, dst, k);

// Output
console.log("The cheapest flight from source to destination within K stops is:", ans);



// Complexity Analysis:
// Time Complexity: O((N+M*K)) (where N is the number of cities, M is the number of flight (edges), and K is the max. number of stops allowed)

// Creating the graph takes O(M) time.
// Each node can be inserted into the queue up to k+1 times (0 stops, 1 stop, ..., up to k stops) making it take O(N*k).
// For each node processed in the queue, we iterate over all its adjacent nodes (edges). If there are E edges in total and each edge can be considered at most k+1 times, the total number of edge considerations takes O(M*k) time.
// Space Complexity: O(M+N*K)

// Storing the graph takes O(M) space.
// Array to store minimum distance takes O(N) space.
// Queue will store N*K elements in the worst case taking O(N*K) space.
