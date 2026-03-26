// Traversal Techniques
// 100
// Medium
// Companies
// Hint
// IFQ
// Given an undirected connected graph with V vertices numbered from 0 to V-1, the task is to implement both Depth First Search (DFS) and Breadth First Search (BFS) traversals starting from the 0th vertex. The graph is represented using an adjacency list where adj[i] contains a list of vertices connected to vertex i. Visit nodes in the order they appear in the adjacency list.


// Examples:

https://static.takeuforward.org/content/ProblemSetter-t7Vxky8v


// Input: V = 5, adj = [[2, 3, 1], [0], [0, 4], [0], [2]]

// Output:[0, 2, 4, 3, 1], [0, 2, 3, 1, 4]

// Explanation:

// DFS: Start from vertex 0. Visit vertex 2, then vertex 4, backtrack to vertex 0, then visit vertex 3, and finally vertex 1. The traversal is 0 → 2 → 4 → 3 → 1.

// BFS: Start from vertex 0. Visit vertices 2, 3, and 1 (in the order they appear in the adjacency list). Then, visit vertex 4 from vertex 2. The traversal is 0 → 2 → 3 → 1 → 4.

// Input: V = 4, adj = [[1, 3], [2, 0], [1], [0]]

// Output: [0, 1, 2, 3], [0, 1, 3, 2]

// Explanation:

// DFS: Start from vertex 0. Visit vertex 1, then vertex 2, backtrack to vertex 0, then visit vertex 3. The traversal is 0 → 1 → 2 → 3.

// BFS: Start from vertex 0. Visit vertices 1 and 3, then visit vertex 2 from vertex 1. The traversal is 0 → 1 → 3 → 2.

// Input: V = 3, adj = [[1, 2], [0], [0]]

// Output:
// [0, 1, 2], [0, 1, 2]
// [0, 2, 1], [0, 1, 2]
// [0, 1, 2], [0, 2, 1]
// [0, 2, 1], [0, 2, 1]

// Submit
// Constraints:
// E= Number of Edges
// 1 ≤ V, E ≤ 104

// Hint 1
// "Use recursion (or a stack) to explore as deep as possible before backtracking. Maintain a visited array to mark visited nodes and avoid cycles. Start from vertex 0 and visit nodes in the order they appear in adj[i]."

// Hint 2
// "Use a queue to explore nodes level by level (FIFO order). Begin from 0, mark it as visited, and process all connected nodes before moving deeper. The traversal order follows the order of neighbors in adj[i]."





//Brute





class Solution {

    /* Helper function to perform BFS
    traversal from the node */
    bfs(node, adj, vis, ans) {
        // Queue data structure
        const q = [];

        // Push the starting node
        q.push(node);

        // Until the queue is empty
        while (q.length > 0) {
            // Get the node
            const current = q.shift();

            // Add the node to answer
            ans.push(current);

            // Traverse for all its neighbours
            for (const it of adj[current]) {
                /* If the neighbour has previously not been
                visited, store in Q and mark as visited */
                if (!vis[it]) {
                    vis[it] = true;
                    q.push(it);
                }
            }
        }
    }

    /* Helper function to recursively
    perform DFS from the node */
    dfs(node, adj, vis, ans) {
        // Mark the node as visited
        vis[node] = true;

        // Add the node to the result
        ans.push(node);

        // Traverse all its neighbours
        for (const it of adj[node]) {
            // If the neighbour is not visited
            if (!vis[it]) {
                // Perform DFS recursively
                this.dfs(it, adj, vis, ans);
            }
        }
    }

    /* Function to return a list containing
    the DFS traversal of the graph */
    dfsOfGraph(V, adj) {
        // Visited array
        const vis = new Array(V).fill(false);

        // Create a list to store DFS
        const ans = [];

        // Traverse all the nodes
        for (let i = 0; i < V; i++) {
            // If the node is unvisited
            if (!vis[i]) {
                // Call DFS from that node
                this.dfs(i, adj, vis, ans);
            }
        }

        // Return the result
        return ans;
    }

    /* Function to return a list containing
    the BFS traversal of the graph */
    bfsOfGraph(V, adj) {
        // Visited array
        const vis = new Array(V).fill(false);

        // To store the result
        const ans = [];

        // Traverse all the nodes
        for (let i = 0; i < V; i++) {
            // If the node is unvisited
            if (!vis[i]) {
                // Mark the node as visited
                vis[i] = true;

                // Call BFS from that node
                this.bfs(i, adj, vis, ans);
            }
        }

        return ans;
    }
}

const main = () => {
    const V = 5;
    const adj = [
        [2, 3, 1],
        [0],
        [0, 4],
        [0],
        [2]
    ];

    // Creating instance of Solution class
    const sol = new Solution();

    // Function call to get the BFS traversal of graph
    const bfs = sol.bfsOfGraph(V, adj);

    // Function call to get the DFS traversal of graph
    const dfs = sol.dfsOfGraph(V, adj);

    // Output
    console.log("The BFS traversal of the given graph is: ", bfs.join(" "));
    console.log("The DFS traversal of the given graph is: ", dfs.join(" "));
}

main();




// Complexity Analysis:
// Time Complexity: O(V+E) (where E represents the number of edges in the graph)
// All the V nodes are traversed during the traversal and all the E edges are processed once taking an overall time complexity of O(V+E).

// Space Complexity: O(V)
// The BFS traversal uses a queue data structure to process the nodes in a level-order fashion. In the worst case, all the nodes will be present in the queue leading to space requirement of O(V).




//DFs


https://lh6.googleusercontent.com/vik8WfOcj6-PKulF6ANSFAxW0j16cw78Xzf3k5HYQHbFsfx-u1VOZfH56T3iblO8KP98z1OEa0iQc_4l8d0WbkIVXnTRVJs53MTBH1X5rPxoeVqkTYHOBPcARVT31gGIsBcsM0RndYOiNCSgjt-2Ppk


class Solution {

    /* Helper function to perform BFS
    traversal from the node */
    bfs(node, adj, vis, ans) {
        // Queue data structure
        const q = [];

        // Push the starting node
        q.push(node);

        // Until the queue is empty
        while (q.length > 0) {
            // Get the node
            const current = q.shift();

            // Add the node to answer
            ans.push(current);

            // Traverse for all its neighbours
            for (const it of adj[current]) {
                /* If the neighbour has previously not been
                visited, store in Q and mark as visited */
                if (!vis[it]) {
                    vis[it] = true;
                    q.push(it);
                }
            }
        }
    }

    /* Helper function to recursively
    perform DFS from the node */
    dfs(node, adj, vis, ans) {
        // Mark the node as visited
        vis[node] = true;

        // Add the node to the result
        ans.push(node);

        // Traverse all its neighbours
        for (const it of adj[node]) {
            // If the neighbour is not visited
            if (!vis[it]) {
                // Perform DFS recursively
                this.dfs(it, adj, vis, ans);
            }
        }
    }

    /* Function to return a list containing
    the DFS traversal of the graph */
    dfsOfGraph(V, adj) {
        // Visited array
        const vis = new Array(V).fill(false);

        // Create a list to store DFS
        const ans = [];

        // Traverse all the nodes
        for (let i = 0; i < V; i++) {
            // If the node is unvisited
            if (!vis[i]) {
                // Call DFS from that node
                this.dfs(i, adj, vis, ans);
            }
        }

        // Return the result
        return ans;
    }

    /* Function to return a list containing
    the BFS traversal of the graph */
    bfsOfGraph(V, adj) {
        // Visited array
        const vis = new Array(V).fill(false);

        // To store the result
        const ans = [];

        // Traverse all the nodes
        for (let i = 0; i < V; i++) {
            // If the node is unvisited
            if (!vis[i]) {
                // Mark the node as visited
                vis[i] = true;

                // Call BFS from that node
                this.bfs(i, adj, vis, ans);
            }
        }

        return ans;
    }
}

const main = () => {
    const V = 5;
    const adj = [
        [2, 3, 1],
        [0],
        [0, 4],
        [0],
        [2]
    ];

    // Creating instance of Solution class
    const sol = new Solution();

    // Function call to get the BFS traversal of graph
    const bfs = sol.bfsOfGraph(V, adj);

    // Function call to get the DFS traversal of graph
    const dfs = sol.dfsOfGraph(V, adj);

    // Output
    console.log("The BFS traversal of the given graph is: ", bfs.join(" "));
    console.log("The DFS traversal of the given graph is: ", dfs.join(" "));
}

main();



// Complexity Analysis:
// Time Complexity: O(V+E) (where E represents the number of edges in the graph)
// All the V nodes are traversed during the traversal and all the E edges are processed once taking an overall time complexity of O(V+E).

// Space Complexity: O(V)
// The DFS traversal uses a stack data structure or recursive stack space to process the nodes in a depth-first fashion. In the worst case, all the nodes will be present in the stack leading to space requirement of O(V).