// Most stones removed with same row or column
// 100
// Medium
// Companies
// Hint
// IFQ
// There are n stones at integer coordinate points on a 2D plane, with at most one stone per coordinate point. Some stones need to be removed.A stone can be removed if it shares the same row or the same column as another stone that has not been removed.



// Given an array of stones of length n where stones[i] = [xi, yi] represents the location of the ith stone, return the maximum possible number of stones that can be removed.


// Examples:
// Input : n=6, stones = [[0, 0],[ 0, 1], [1, 0],[1, 2],[2, 1],[2, 2]]

// Output: 5

// Explanation: One of the many ways to remove 5 stones is to remove the following stones:

// [0,0], [1,0], [0,1], [2,1], [1,2]

// Input : n = 6, stones = [[0, 0], [0, 2], [1, 3], [3, 1], [3, 2], [4, 3]]

// Output: 4

// Explanation: We can remove the following stones: [0,0], [0,2], [1,3], [3,1]

// Input: n = 2, stones = [[0, 0], [0, 2]]

// Output:
// 1
// 3
// 2
// 4

// Submit
// Constraints:
//   1 <= n <=1000
//   0 <= x[i], y[i]<= 104
//   No two stones are at same position.

// Similar Problems

// Hint 1
// "Treat each row and column as a node and stones as edges connecting them. Merge stones that share the same row or column using Union-Find. If there are C connected components, at least C stones must remain. The maximum stones that can be removed is n - C."

// Hint 2
// "Build a graph where each stone is a node. Perform DFS/BFS to count connected components. The maximum removals is again n - C."/

https://static.takeuforward.org/premium/Graphs/Hard%20Problems%20II/Most%20stones%20removed%20with%20same%20row%20or%20column/-kLCTPQgf
https://static.takeuforward.org/premium/Graphs/Hard%20Problems%20II/Most%20stones%20removed%20with%20same%20row%20or%20column/-emYO5sWZ
https://static.takeuforward.org/premium/Graphs/Hard%20Problems%20II/Most%20stones%20removed%20with%20same%20row%20or%20column/-ano5jM31




//Dry run

https://static.takeuforward.org/premium/Graphs/Hard%20Problems%20II/Most%20stones%20removed%20with%20same%20row%20or%20column/m1.drawio.png-eXzoObU4
https://static.takeuforward.org/premium/Graphs/Hard%20Problems%20II/Most%20stones%20removed%20with%20same%20row%20or%20column/c2.drawio.png-jwaGEWWw
https://static.takeuforward.org/premium/Graphs/Hard%20Problems%20II/Most%20stones%20removed%20with%20same%20row%20or%20column/c3.drawio.png-xUsQysrF
https://static.takeuforward.org/premium/Graphs/Hard%20Problems%20II/Most%20stones%20removed%20with%20same%20row%20or%20column/c4.drawio.png-gTvwDu5r
https://static.takeuforward.org/premium/Graphs/Hard%20Problems%20II/Most%20stones%20removed%20with%20same%20row%20or%20column/c5.drawio.png-xk-u5C2Y
https://static.takeuforward.org/premium/Graphs/Hard%20Problems%20II/Most%20stones%20removed%20with%20same%20row%20or%20column/c6.drawio.png-16hQu_ay

class DisjointSet {
    // Constructor
    constructor(n) {
        /* To store the ranks, parents and sizes 
        of different set of vertices */
        this.rank = new Array(n + 1).fill(0);
        this.parent = new Array(n + 1).fill(0).map((_, i) => i);
        this.size = new Array(n + 1).fill(1);
    }

    // Function to find ultimate parent
    findUPar(node) {
        if (node === this.parent[node]) return node;
        this.parent[node] = this.findUPar(this.parent[node]);
        return this.parent[node];
    }

    // Function to implement union by rank
    unionByRank(u, v) {
        const ulp_u = this.findUPar(u);
        const ulp_v = this.findUPar(v);
        if (ulp_u === ulp_v) return;
        if (this.rank[ulp_u] < this.rank[ulp_v]) {
            this.parent[ulp_u] = ulp_v;
        } else if (this.rank[ulp_v] < this.rank[ulp_u]) {
            this.parent[ulp_v] = ulp_u;
        } else {
            this.parent[ulp_v] = ulp_u;
            this.rank[ulp_u]++;
        }
    }

    // Function to implement union by size
    unionBySize(u, v) {
        const ulp_u = this.findUPar(u);
        const ulp_v = this.findUPar(v);
        if (ulp_u === ulp_v) return;
        if (this.size[ulp_u] < this.size[ulp_v]) {
            this.parent[ulp_u] = ulp_v;
            this.size[ulp_v] += this.size[ulp_u];
        } else {
            this.parent[ulp_v] = ulp_u;
            this.size[ulp_u] += this.size[ulp_v];
        }
    }
}

// Solution class
class Solution {
    // Function to remove maximum stones 
    maxRemove(stones, n) {
        // To store the maximum row and column having a stone
        let maxRow = 0;
        let maxCol = 0;
        
        // Iterate on all the nodes
        for (const it of stones) {
            maxRow = Math.max(maxRow, it[0]);
            maxCol = Math.max(maxCol, it[1]);
        }
        
        // Disjoint Set data structure
        const ds = new DisjointSet(maxRow + maxCol + 1);
        
        // To store the nodes having a stone in Disjoint Set
        const stoneNodes = new Map();
        
        // Iterate on all stones
        for (const it of stones) {
            // Row number
            const nodeRow = it[0];
            
            // Converted column number
            const nodeCol = it[1] + maxRow + 1;
            
            // United two nodes
            ds.unionBySize(nodeRow, nodeCol);
            
            // Add the nodes to the map
            stoneNodes.set(nodeRow, 1);
            stoneNodes.set(nodeCol, 1);
        }
        
        // To store the number of connected components
        let k = 0;
        
        // Iterate on the set
        for (const key of stoneNodes.keys()) {
            // Increment the count if a new component is found
            if (ds.findUPar(key) === key) {
                k++;
            }
        }
        
        // Return the answer
        return n - k;
    }
}

// Main function to test the Solution class
(function main() {
    const n = 6;
    const stones = [
        [0, 0], [0, 1], [1, 0],
        [1, 2], [2, 1], [2, 2]
    ];

    // Creating instance of Solution class
    const sol = new Solution();
    
    // Function call to get the size of the largest island
    const ans = sol.maxRemove(stones, n);
    
    // Output
    console.log("The size of the largest island is: " + ans);
})();



// Complexity Analysis:
// Time Complexity: O(N) The given stones array is traversed multiple times. Traversing the hashset will also take O(N) time.

// Space Complexity: O(Max Row number + Max Column number) The Disjoint set will store the nodes using the parent and size/rank array which will take (2*number of nodes) space. Since, the number of nodes = max row number + max column number, the overall space complexity is O(Max Row number + Max Column number).