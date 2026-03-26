// Disjoint Set
// 100
// Hard
// Companies
// Hint
// IFQ
// Design a disjoint set (also called union-find) data structure that supports the following operations:



// DisjointSet(int n) initializes the disjoint set with n elements.

// void unionByRank(int u, int v) merges the sets containing u and v using the rank heuristic.

// void unionBySize(int u, int v) merges the sets containing u and v using the size heuristic.

// bool find(int u, int v) checks if the elements u and v are in the same set and returns true if they are, otherwise false.


// Examples:
// Input:

// ["DisjointSet", "unionByRank", "unionBySize", "find", "find"]

// [[5], [0, 1], [2, 3], [0, 1], [0, 3]]



// Output:

// [null, null, null, true, false]



// Explanation:

// DisjointSet ds = new DisjointSet(5); // Initialize a disjoint set with 5 elements

// ds.unionByRank(0, 1); // Merge sets containing 0 and 1 using rank

// ds.unionBySize(2, 3); // Merge sets containing 2 and 3 using size

// ds.find(0, 1); // Returns true as 0 and 1 are in the same set

// ds.find(0, 3); // Returns false as 0 and 3 are not in the same set

// Input:

// ["DisjointSet", "unionBySize", "unionBySize", "find", "find"]

// [[3], [0, 1], [1, 2], [0, 2], [0, 1]]



// Output:

// [null, null, null, true, true]



// Explanation:

// DisjointSet ds = new DisjointSet(3); // Initialize a disjoint set with 3 elements

// ds.unionBySize(0, 1); // Merge sets containing 0 and 1 using size

// ds.unionBySize(1, 2); // Merge sets containing 1 and 2 using rank

// ds.find(0, 2); // Returns true as 0 and 2 are in the same set

// ds.find(0, 1); // Returns true as 0 and 1 are in the same set

// Input:

// ["DisjointSet", "unionByRank", "unionBySize", "unionByRank", "find", "find"]

// [[5], [0, 1], [3, 4], [1, 2], [0, 2], [1, 3]]

// Output:
// [null, null, null, null, false, false]
// [null, null, null, null, true, true]
// [null, null, null, null, true, false]
// [null, null, null, null, false, true]

// Submit
// Constraints:
// 1 <= n <= 104
// 0 <= u, v < n
// At most 5 * 104 calls will be made to unionByRank, unionBySize, and find

// Similar Problems

// Hint 1
// When calling find(), update the parent pointer to the root, making future lookups O(1).

// Hint 2
// "Attach the smaller height tree to the larger height tree to keep the structure balanced. Attach the smaller set to the larger set to keep set sizes balanced."


//Disjoint Set Union Bt Rank


https://static.takeuforward.org/premium/Graphs/Minimum%20Spanning%20Tree/Disjoint%20Set/-HDgMaS5x
https://static.takeuforward.org/premium/Graphs/Minimum%20Spanning%20Tree/Disjoint%20Set/-KQhWvu5R

https://static.takeuforward.org/premium/Graphs/Minimum%20Spanning%20Tree/Disjoint%20Set/-HKMmzPmY

https://static.takeuforward.org/premium/Graphs/Minimum%20Spanning%20Tree/Disjoint%20Set/-Z99i1Fnx


https://static.takeuforward.org/premium/Graphs/Minimum%20Spanning%20Tree/Disjoint%20Set/-yMVdGF0d
https://static.takeuforward.org/premium/Graphs/Minimum%20Spanning%20Tree/Disjoint%20Set/-ctntyrsN
https://static.takeuforward.org/premium/Graphs/Minimum%20Spanning%20Tree/Disjoint%20Set/-aJMf_1Lg



class DisjointSet {
    // Constructor
    constructor(n) {
        // Resize the arrays
        this.rank = new Array(n + 1).fill(0);
        this.parent = new Array(n + 1);
        this.size = new Array(n + 1).fill(1);

        // Initialise each node with its own value
        for (let i = 0; i <= n; i++) {
            this.parent[i] = i;
        }
    }

    /* Helper function to find ultimate
    parent along with path compression */
    findUPar(node) {
        // Base case
        if (node === this.parent[node])
            return node;

        // Backtracking step for path compression
        this.parent[node] = this.findUPar(this.parent[node]);
        return this.parent[node];
    }

    /* Function to determine if two nodes 
    are in the same component or not */
    find(u, v) {
        // Return true if both have same ultimate parent 
        return (this.findUPar(u) === this.findUPar(v));
    }

    /* Function to perform union of 
    two nodes based on ranks */
    unionByRank(u, v) {
        // Get the ultimate parents of both nodes
        let ulp_u = this.findUPar(u);
        let ulp_v = this.findUPar(v);

        // Return if nodes already belong to the same component
        if (ulp_u === ulp_v) return;

        /* Otherwise, join the node to the other 
        node having higher ranks among the two */
        if (this.rank[ulp_u] < this.rank[ulp_v]) {
            // Update the parent
            this.parent[ulp_u] = ulp_v;
        } else if (this.rank[ulp_v] < this.rank[ulp_u]) {
            // Update the parent
            this.parent[ulp_v] = ulp_u;
        } 
        /* If both have same rank, join any node to the 
        other and increment the rank of the parent node */
        else {
            // Update the parent
            this.parent[ulp_v] = ulp_u;
            // Update the rank
            this.rank[ulp_u]++;
        }
    }

    /* Function to perform union of 
    two nodes based on sizes */
    unionBySize(u, v) {
        // Get the ultimate parents of both nodes
        let ulp_u = this.findUPar(u);
        let ulp_v = this.findUPar(v);

        // Return if nodes already belong to the same component
        if (ulp_u === ulp_v) return;

        /* Otherwise, join the node belonging to the smaller 
        component to the node belonging to bigger component */
        if (this.size[ulp_u] < this.size[ulp_v]) {
            // Update the parent
            this.parent[ulp_u] = ulp_v;
            // Update the size 
            this.size[ulp_v] += this.size[ulp_u];
        } else {
            // Update the parent
            this.parent[ulp_v] = ulp_u;
            // Update the size
            this.size[ulp_u] += this.size[ulp_v];
        }
    }
}

const main = () => {
    // Disjoint Data structure
    const ds = new DisjointSet(7);
    ds.unionByRank(1, 2); // Adding edge between 1 and 2
    ds.unionByRank(2, 3); // Adding edge between 2 and 3
    ds.unionByRank(4, 5); // Adding edge between 4 and 5
    ds.unionByRank(6, 7); // Adding edge between 6 and 7
    ds.unionByRank(5, 6); // Adding edge between 5 and 6

    /* Checking if node 3 and node 7 
    are in the same component */
    if (ds.find(3, 7))
        console.log("They belong to the same components.");
    else
        console.log("They do not belong to the same components.");

    ds.unionByRank(3, 7); // Adding edge between 3 and 7

    /* Checking again if node 3 and node 7 
    are in the same component */
    if (ds.find(3, 7))
        console.log("They belong to the same components.");
    else
        console.log("They do not belong to the same components.");
};

main();


// Complexity Analysis:
// Time Complexity: O(1)
// The actual time complexity of UnionByRank() and findPar() methods is O(4α), which is very small and close to 1. This 4α term has a long mathematical derivation not required for an interview.

// Space Complexity: O(2N) (where N is the number of nodes)
// The Disjoint Set Data structure uses a parent and a rank array each of size N.



//Disjoint Set Union by Size
https://static.takeuforward.org/premium/Graphs/Minimum%20Spanning%20Tree/Disjoint%20Set/-uxyc1VYi

https://static.takeuforward.org/premium/Graphs/Minimum%20Spanning%20Tree/Disjoint%20Set/-FXawmnSJ


https://static.takeuforward.org/premium/Graphs/Minimum%20Spanning%20Tree/Disjoint%20Set/maks-05.png-MzoDWLyD
https://static.takeuforward.org/premium/Graphs/Minimum%20Spanning%20Tree/Disjoint%20Set/maks-06.png-LAdqHfdT


class DisjointSet {
   // Constructor
   constructor(n) {
       // Resize the arrays
       this.rank = new Array(n + 1).fill(0);
       this.parent = new Array(n + 1);
       this.size = new Array(n + 1).fill(1);

       // Initialise each node with its own value
       for (let i = 0; i <= n; i++) {
           this.parent[i] = i;
       }
   }

   /* Helper function to find ultimate
   parent along with path compression */
   findUPar(node) {
       // Base case
       if (node === this.parent[node])
           return node;

       // Backtracking step for path compression
       this.parent[node] = this.findUPar(this.parent[node]);
       return this.parent[node];
   }

   /* Function to determine if two nodes 
   are in the same component or not */
   find(u, v) {
       // Return true if both have same ultimate parent 
       return (this.findUPar(u) === this.findUPar(v));
   }

   /* Function to perform union of 
   two nodes based on ranks */
   unionByRank(u, v) {
       // Get the ultimate parents of both nodes
       let ulp_u = this.findUPar(u);
       let ulp_v = this.findUPar(v);

       // Return if nodes already belong to the same component
       if (ulp_u === ulp_v) return;

       /* Otherwise, join the node to the other 
       node having higher ranks among the two */
       if (this.rank[ulp_u] < this.rank[ulp_v]) {
           // Update the parent
           this.parent[ulp_u] = ulp_v;
       } else if (this.rank[ulp_v] < this.rank[ulp_u]) {
           // Update the parent
           this.parent[ulp_v] = ulp_u;
       } 
       /* If both have same rank, join any node to the 
       other and increment the rank of the parent node */
       else {
           // Update the parent
           this.parent[ulp_v] = ulp_u;
           // Update the rank
           this.rank[ulp_u]++;
       }
   }

   /* Function to perform union of 
   two nodes based on sizes */
   unionBySize(u, v) {
       // Get the ultimate parents of both nodes
       let ulp_u = this.findUPar(u);
       let ulp_v = this.findUPar(v);

       // Return if nodes already belong to the same component
       if (ulp_u === ulp_v) return;

       /* Otherwise, join the node belonging to the smaller 
       component to the node belonging to bigger component */
       if (this.size[ulp_u] < this.size[ulp_v]) {
           // Update the parent
           this.parent[ulp_u] = ulp_v;
           // Update the size 
           this.size[ulp_v] += this.size[ulp_u];
       } else {
           // Update the parent
           this.parent[ulp_v] = ulp_u;
           // Update the size
           this.size[ulp_u] += this.size[ulp_v];
       }
   }
}

const main = () => {
   // Disjoint Data structure
   const ds = new DisjointSet(7);
   ds.unionBySize(1, 2); // Adding edge between 1 and 2
   ds.unionBySize(2, 3); // Adding edge between 2 and 3
   ds.unionBySize(4, 5); // Adding edge between 4 and 5
   ds.unionBySize(6, 7); // Adding edge between 6 and 7
   ds.unionBySize(5, 6); // Adding edge between 5 and 6

   /* Checking if node 3 and node 7 
   are in the same component */
   if (ds.find(3, 7))
       console.log("They belong to the same components.");
   else
       console.log("They do not belong to the same components.");

   ds.unionBySize(3, 7); // Adding edge between 3 and 7

   /* Checking again if node 3 and node 7 
   are in the same component */
   if (ds.find(3, 7))
       console.log("They belong to the same components.");
   else
       console.log("They do not belong to the same components.");
};

main();



// Complexity Analysis:
// Time Complexity: O(1)
// The actual time complexity of UnionBySize() and findPar() methods is O(4α), which is very small and close to 1. This 4α term has a long mathematical derivation not required for an interview.

// Space Complexity: O(2N) (where N is the number of nodes)
// The Disjoint Set Data structure uses a parent and a size array each of size N.