// Kosaraju's algorithm
// 100
// Hard
// Companies
// Hint
// IFQ
// Given a Directed Graph with V vertices (Numbered from 0 to V-1) and E edges. An edge is represented [ai,bi] denoting a directed edge from vertex ai to bi. Find the number of strongly connected components in the graph.


// Examples:
// Input: V=5, E=[[0,2], [1,0], [2,1], [0,3], [3,4]]




https://static.takeuforward.org/content/ProblemSetter-PnLIld6k


// Output: 3

// Explanation: Three strongly connected components are marked below:

https://static.takeuforward.org/content/ProblemSetter-o_TbPDq_



// Input: V=8, E=[[0,1], [1,2], [2,0], [2,3], [3,4], [4,5], [4,7], [5,6], [6,4], [6,7]]





// Output: 4
https://static.takeuforward.org/content/ProblemSetter-D_9a6TOG

// Explanation: Four strongly connected components are marked below:

https://static.takeuforward.org/content/ProblemSetter-izephqU5


// Input: V=3, E=[[0,1], [1,2]]

// Output:
// 2
// 3
// 1
// 4

// Submit
// Constraints:
// 1 ≤ V ≤ 5000

// 0 ≤ E ≤ (V*(V-1))

// 0 ≤ ai, bi ≤ V-1


// Hint 1
// Perform DFS in normal order, storing nodes in a stack based on their finishing time (Topological Sort).

// Hint 2
// Reverse the graph (transpose the edges) and process nodes in stack order, counting SCCs using another DFS.


https://static.takeuforward.org/premium/Graphs/Additional%20Algorithms/Kosaraju's%20algorithm/Image_1-lo_SV3W6


https://static.takeuforward.org/content/ProblemSetter-D_9a6TOG


https://static.takeuforward.org/premium/Graphs/Additional%20Algorithms/Kosaraju's%20algorithm/Image_3-kk6sDOho


https://static.takeuforward.org/premium/Graphs/Additional%20Algorithms/Kosaraju's%20algorithm/Image_4-Lg1fvvSV



https://static.takeuforward.org/premium/Graphs/Additional%20Algorithms/Kosaraju's%20algorithm/Image_5-AzznYXJB





//Dry run
https://static.takeuforward.org/premium/Graphs/Additional%20Algorithms/Kosaraju's%20algorithm/01.drawio.png-iNzmf3gL
https://static.takeuforward.org/premium/Graphs/Additional%20Algorithms/Kosaraju's%20algorithm/02.drawio.png-ZaoLdoyH
https://static.takeuforward.org/premium/Graphs/Additional%20Algorithms/Kosaraju's%20algorithm/03.drawio.png-dd25JUyq
https://static.takeuforward.org/premium/Graphs/Additional%20Algorithms/Kosaraju's%20algorithm/04.drawio.png-SQQxWUU3




class Solution {
    /* Function to perform DFS for storing the nodes 
    in stack based on their finishing time */
    dfs(node, vis, adj, st) {
        // Mark the node as visited
        vis[node] = 1;

        // Traverse all its neighbors
        adj[node].forEach(it => {
            if (!vis[it]) {
                // Recursively perform DFS if not visited already
                this.dfs(it, vis, adj, st);
            }
        });

        // Push the node in stack
        st.push(node);
    }

    /* Helper function to perform DFS for finding 
    number of Strongly connected components */
    helperDFS(node, vis, adjT) {
        // Mark the node as visited
        vis[node] = 1;

        // Traverse all its neighbors
        adjT[node].forEach(it => {
            if (!vis[it]) {
                // Recursively perform DFS if not already visited
                this.helperDFS(it, vis, adjT);
            }
        });
    }

    /* Function call to find the number of 
    strongly connected components */
    kosaraju(V, adj) {
        // Visited array
        let vis = new Array(V).fill(0);

        // Stack data structure 
        let st = [];

        /* Perform initial DFS to store the nodes 
        in stack based on their finishing time */
        for (let i = 0; i < V; i++) {
            if (!vis[i]) {
                this.dfs(i, vis, adj, st);
            }
        }

        // To store the revered graph
        let adjT = new Array(V).fill(null).map(() => []);

        /* Reverse all the edges of original 
        graph to the reversed graph */
        for (let i = 0; i < V; i++) {
            // Mark the node as unvisited
            vis[i] = 0;

            // Add the reversed edge
            adj[i].forEach(it => {
                adjT[it].push(i);
            });
        }

        /* To store the count of strongly 
        connected components */
        let count = 0;

        /* Start DFS call from every unvisited 
        node based on their finishing time */
        while (st.length > 0) {
            // Get the node
            let node = st.pop();

            // If not visited already
            if (!vis[node]) {
                count += 1;
                this.helperDFS(node, vis, adjT);
            }
        }

        // Return the result
        return count;
    }
}

// Main function
(function() {
    const V = 5;
    let adj = new Array(V).fill(null).map(() => []);
    adj[0].push(2);
    adj[0].push(3);
    adj[1].push(0);
    adj[2].push(1);
    adj[3].push(4);

    let sol = new Solution();
    let count = sol.kosaraju(V, adj);
    console.log("Number of strongly connected components:", count);
})();



// Complexity Analysis:
// Time Complexity: O(V+E) (where E represent the number of edges)
// Two DFS traversals are made each taking an O(V+E) time. Reversing all the edges in the graph takes O(E) time.

// Space Complexity: O(V+E)
// Storing the transposed graph takes O(V+E) space and the space due to the stack and visited array will be O(V) each.