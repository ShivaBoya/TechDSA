// Connected Components
// 100
// Medium
// Companies
// Hint
// IFQ
// Given a undirected Graph consisting of V vertices numbered from 0 to V-1 and E edges. The ith edge is represented by [ai,bi], denoting a edge between vertex ai and bi. We say two vertices u and v belong to a same component if there is a path from u to v or v to u. Find the number of connected components in the graph.



// A connected component is a subgraph of a graph in which there exists a path between any two vertices, and no vertex of the subgraph shares an edge with a vertex outside of the subgraph.


// Examples:
https://static.takeuforward.org/content/ProblemSetter-g_oC8sRD

// Input: V=4, edges=[[0,1],[1,2]]

// Output: 2

// Explanation: Vertices {0,1,2} forms the first component and vertex 3 forms the second component.

// Input: V = 7, edges = [[0, 1], [1, 2], [2, 3], [4, 5]]

// Output: 3

// Explanation:

// The edges [0, 1], [1, 2], [2, 3] form a connected component with vertices {0, 1, 2, 3}.

// The edge [4, 5] forms another connected component with vertices {4, 5}.

// Therefore, the graph has 3 connected components: {0, 1, 2, 3}, {4, 5}, and the isolated vertices {6} (vertices 6 and any other unconnected vertices).

// Input: V = 5, edges = [[0, 1], [1, 2], [3, 4]]

// Output:
// 1
// 2
// 4
// 3

// Submit
// Constraints:
// 1 ≤ V, edges.length ≤ 104
// 0 <= edges[i][0], edges[i][1] <= V-1
// All edges are unique

// Hint 1
// Maintain a boolean array visited[V], where visited[i] = True means the node has already been counted in a component. Start DFS/BFS from an unvisited node, marking all reachable nodes in that component as visited.

// Hint 2
// Another approach is Union-Find (Disjoint Set Union) to keep track of components. Initially, each node is its own component. For each edge (a, b), merge the sets containing a and b. The number of unique parents in the DSU



https://lh3.googleusercontent.com/sDVRYlJkE03iLf86hfv-90LJumUlNJqv9Osa0KiPjsVyU-QeFt2GFOyswPQYn03JqnQOezQDHt2JsuR6i_rGsVspGaui3U-I1NUQPxSO2EYTVChPiQHMzHpYyqd-EUyMiMBLyMvjS16eS9iIxoCJRDY


class Solution {
    // Function for BFS traversal
    bfs(node, adjLs, vis) {
        // Mark the node as visited
        vis[node] = 1;

        // Queue required for BFS traversal
        const q = [];

        // To start traversal from node
        q.push(node);

        /* Keep on traversing till 
        the queue is not empty */
        while (q.length > 0) {
            // Get the node
            const i = q.shift();

            // Traverse its unvisited neighbours
            for (const adjNodes of adjLs[i]) {
                if (vis[adjNodes] !== 1) {
                    // Mark the node as visited
                    vis[adjNodes] = 1;

                    // Add the node to queue
                    q.push(adjNodes);
                }
            }
        }
    }

    // Function for DFS traversal
    dfs(node, adjLs, vis) {
        // Mark the node as visited
        vis[node] = 1;

        // Traverse its unvisited neighbours
        for (const it of adjLs[node]) {
            if (!vis[it]) {
                // Recursively perform DFS
                this.dfs(it, adjLs, vis);
            }
        }
    }

    /* Function call to find the number of 
    connected components in the given graph */
    findNumberOfComponent(V, edges) {
        const E = edges.length;
        
        // To store adjacency list
        const adjLs = Array.from({ length: V }, () => []);

        // Add edges to adjacency list
        for (let i = 0; i < E; i++) {
            adjLs[edges[i][0]].push(edges[i][1]);
            adjLs[edges[i][1]].push(edges[i][0]);
        }

        // Visited array
        const vis = new Array(V).fill(0);

        // Variable to store number of components
        let cnt = 0;

        // Start Traversal
        for (let i = 0; i < V; i++) {
            // If the node is not visited
            if (!vis[i]) {
                // Increment counter
                cnt++;

                /* Start traversal from current 
                node using any traversal */
                this.bfs(i, adjLs, vis);
                // this.dfs(i, adjLs, vis);
            }
        }

        // Return the count
        return cnt;
    }
}

const main = () => {
    const V = 4;
    const edges = [
        [0, 1],
        [1, 2]
    ];

    // Creating an instance of 
    // Solution class
    const sol = new Solution();

    // Function call to find the number of 
    // connected components in the given graph
    const ans = sol.findNumberOfComponent(V, edges);

    console.log("The number of components in the given graph is:", ans);
};

main();




// Complexity Analysis:
// Time Complexity: O(V + E) (where V denotes the number of nodes, E denotes the number of edges)

// Converting the edges to adjacency list takes O(E) time.
// Considering overall, all the nodes are visited through traversal techniques which takes O(V+ E) time.
// Space Complexity: O(V + E)

// Storing the adjacency list takes O(E) space.