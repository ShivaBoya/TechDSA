// Accounts merge
// 100
// Hard
// Companies
// Hint
// IFQ
// Given a list of accounts where each element account [i] is a list of strings, where the first element account [i][0] is a name, and the rest of the elements are emails representing emails of the account.



// Now, merge these accounts. Two accounts definitely belong to the same person if there is some common email to both accounts. Note that even if two accounts have the same name, they may belong to different people as people could have the same name. A person can have any number of accounts initially, but all of their accounts definitely have the same name.



// After merging the accounts, return the accounts in the following format: the first element of each account is the name, and the rest of the elements are emails in sorted order.


// Examples:
// Input: N = 4,

// accounts =

// [["John","johnsmith@mail.com","john_newyork@mail.com"],

// ["John","johnsmith@mail.com","john00@mail.com"],

// ["Mary","mary@mail.com"],

// ["John","johnnybravo@mail.com"]]



// Output: [["John","john00@mail.com","john_newyork@mail.com", "johnsmith@mail.com"],

// ["Mary","mary@mail.com"],

// ["John","johnnybravo@mail.com"]]



// Explanation: The first and the second John are the same person as they have a common email. But the third Mary and fourth John are not the same as they do not have any common email. The result can be in any order but the emails must be in sorted order. The following is also a valid result:

// [['Mary', 'mary@mail.com'],

// ['John', 'johnnybravo@mail.com'],

// ['John', 'john00@mail.com' , 'john_newyork@mail.com', 'johnsmith@mail.com' ]]

// Input: N = 6,

// accounts =

// [["John","j1@com","j2@com","j3@com"],

// ["John","j4@com"],

// ["Raj",”r1@com”, “r2@com”],

// ["John","j1@com","j5@com"],

// ["Raj",”r2@com”, “r3@com”],

// ["Mary","m1@com"]]



// Output: [["John","j1@com","j2@com","j3@com","j5@com"],

// ["John","j4@com"],

// ["Raj",”r1@com”, “r2@com”, “r3@com”],

// ["Mary","m1@com"]]



// Explanation: The first and the fourth John are the same person here as they have a common email. And the third and the fifth Raj are also the same person. So, the same accounts are merged.

// Input: N = 3,



// accounts = [

//   ["Alice", "alice@mail.com", "alice_work@mail.com"],

//   ["Bob", "bob@gmail.com"],

//   ["Alice", "alice_personal@mail.com", "alice@mail.com"]

// ]

// Output:
// [['Alice', 'alice@mail.com', 'alice_personal@mail.com'], ['Alice', 'alice_personal@mail.com' ,alice_work@mail.com'], ['Bob', bob@gmail.com']]
// [['Alice', 'alice@mail.com', 'alice_personal@mail.com'], ['Alice', 'alice_work@mail.com'], ['Bob', bob@gmail.com']]
// [['Alice', 'alice@mail.com', 'alice_personal@mail.com', 'alice_work@mail.com'], ['Bob', bob@gmail.com']]
// [['Alice', 'alice@mail.com'], ['Alice', 'alice_personal@mail.com', 'alice_work@mail.com'], ['Bob', bob@gmail.com']]

// Submit
// Constraints:
// ·  1 <= N <= 1000

// ·  2 <= accounts[i].size <= 15

// ·  1 <= accounts[i][j].size <= 30

// ·  accounts[i][0] consists of English letters.


// Hint 1
// Map each email to a unique identifier (index) using Union-Find. Merge emails that belong to the same account by performing Union operations on them.

// Hint 2
// "Group all emails by their root parent and store them under the correct name. Sort and format the result to match the required output. "


https://static.takeuforward.org/premium/Graphs/Hard%20Problems%20II/Accounts%20merge/l1.drawio.png-vKWFw31L
https://static.takeuforward.org/premium/Graphs/Hard%20Problems%20II/Accounts%20merge/Untitled%20Diagram.drawio%20(3).png-KYWOfJ_K
https://static.takeuforward.org/premium/Graphs/Hard%20Problems%20II/Accounts%20merge/Untitled%20Diagram.drawio%20(4).png-RJNBXLMW



class DisjointSet {
    /* To store the ranks, parents and 
    sizes of different set of vertices */
    constructor(n) {
        this.rank = new Array(n + 1).fill(0);
        this.parent = new Array(n + 1).fill(0).map((_, i) => i);
        this.size = new Array(n + 1).fill(1);
    }

    // Function to find ultimate parent
    findUPar(node) {
        if (node === this.parent[node])
            return node;
        this.parent[node] = this.findUPar(this.parent[node]);
        return this.parent[node];
    }

    // Function to implement union by rank
    unionByRank(u, v) {
        let ulp_u = this.findUPar(u);
        let ulp_v = this.findUPar(v);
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
        let ulp_u = this.findUPar(u);
        let ulp_v = this.findUPar(v);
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
    
    // Function to merge the accounts
    accountsMerge(accounts) {
        let n = accounts.length; // Number of accounts
        
        // Disjoint Set data structure
        let ds = new DisjointSet(n);
        
        // Hashmap to store the pair: {mails, node}
        let mapMailNode = new Map();
        
        // Iterate on all the accounts
        for (let i = 0; i < n; i++) {
            
            // Iterate on all the mails of the person
            for (let j = 1; j < accounts[i].length; j++) {
                
                // Get the mail
                let mail = accounts[i][j];
                
                // If this mail was not already existing
                if (!mapMailNode.has(mail)) {
                    
                    // Add it to the hashmap
                    mapMailNode.set(mail, i);
                }
                
                /* Otherwise join it with 
                the previous component */
                else {
                    
                    // Unite the components
                    ds.unionBySize(i, mapMailNode.get(mail));
                }
            }
        }
        
        // To store the merged mails
        let mergedMail = Array.from({ length: n }, () => []);
        
        // Iterate on the Hashmap
        for (let [mail, node] of mapMailNode.entries()) {
            let root = ds.findUPar(node);
            mergedMail[root].push(mail);
        }
        
        // To return the result
        let ans = [];
        
        // Iterate on all list of merged mails
        for (let i = 0; i < n; i++) {
            
            /* If a person has no mails, 
            skip the iteration */
            if (mergedMail[i].length === 0) 
                continue;
                
            // Otherwise, add all the merged mails of person 
            mergedMail[i].sort();
            let temp = [accounts[i][0], ...mergedMail[i]];
            ans.push(temp);
        }
        ans.sort((a, b) => a[0].localeCompare(b[0]));
        return ans;
    }
}

let accounts = [
    ["John","johnsmith@mail.com","john_newyork@mail.com"],
    ["John","johnsmith@mail.com","john00@mail.com"],
    ["Mary","mary@mail.com"],
    ["John","johnnybravo@mail.com"]
];

// Creating instance of Solution class
let sol = new Solution();

// Function call to merge the accounts
let ans = sol.accountsMerge(accounts);

// Output
console.log("The merged accounts are:");
for (let account of ans) {
    console.log(account.join(" "));
}


// Complexity Analysis:
// Time Complexity: O(N+E) + O(E*4ɑ) + O(N*(ElogE + E)) (where E = no. of emails)

// Visiting all the emails takes O(N+E) time.
// In the worst case, all the accounts can be merged taking O(E*4ɑ) time.
// All the emails to the result list and Sorting the emails take O(N*(ElogE + E)) times.
// Space Complexity: O(N+E)

// The hashmap will store all the emails taking O(E) space.
// The disjoint set data structure uses parent and size/rank arrays taking O(N) space.
// The resulting list will take up O(E) space.