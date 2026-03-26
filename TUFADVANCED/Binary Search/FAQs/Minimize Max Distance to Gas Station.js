// Minimize Max Distance to Gas Station
// 100
// Hard
// Companies
// Hint
// IFQ
// Given a sorted array arr of size n, containing integer positions of n gas stations on the X-axis, and an integer k, place k new gas stations on the X-axis. The new gas stations can be placed anywhere on the non-negative side of the X-axis, including non-integer positions. Let dist be the maximum distance between adjacent gas stations after adding the k new gas stations. Find the minimum value of dist.


// Examples:
// Input: n = 10, arr = [1, 2, 3, 4, 5, 6 ,7, 8, 9, 10], k = 10

// Output: 0.50000

// Explanation: One of the possible ways to place 10 gas stations is [1, 1.5, 2, 2.5, 3, 3.5, 4, 4.5, 5, 5.5, 6, 6.5, 7, 7.5, 8, 8.5, 9, 9.5, 10]. Thus the maximum difference between adjacent gas stations is 0.5. Hence, the value of dist is 0.5. It can be shown that there is no possible way to add 10 gas stations in such a way that the value of dist is lower than this.

// Input : n = 10, arr = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10], k = 1

// Output: 1.00000

// Explanation: One of the possible ways to place 1 gas station is [0.5, 1, 1.5, 2, 3, 4, 5, 6, 7, 8, 9, 10]. Thus the maximum difference between adjacent gas stations is still 1. Hence, the value of dist is 1. It can be shown that there is no possible way to add 1 gas station in such a way that the value of dist is lower than this. 

// Input: n = 10, arr= [3, 6, 12, 19, 33, 44, 67, 72, 89, 95], k = 2

// Output:
// 12.00000
// 15.00000
// 13.00000
// 14.00000

// Submit
// Constraints:
// 10 <= n <= 5000 
// 0 <= arr[i] <= 109
// arr is sorted in a strictly increasing order 
// 0 <= k <= 105

// Similar Problems

// Hint 1
// For a given dist, calculate the number of new gas stations required to ensure that no gap exceeds dist. Sum the required gas stations across all gaps. If the total gas stations required is less than or equal to k, the given dist is feasible.

// Hint 2
// "If dist is feasible (i.e., the required gas stations ≤k), search for a smaller dist (high=mid). If dist is not feasible, search for a larger dist (low=mid+ϵ), where ϵ ensures precision for floating-point values."


//Brute
class Solution {
    /* Function to minimize the maximum
    distance between gas stations */
    minimiseMaxDistance(arr, k) {
    const n = arr.length; 
    
    /* Array to store how many gas 
        stations are placed in each section*/
    const howMany = new Array(n - 1).fill(0);

    //Pick and place k gas stations
    for (let gasStations = 1; gasStations <= k; gasStations++) {
        let maxSection = -1;
        let maxInd = -1;
        
        /* Find the maximum section 
        and insert the gas station*/
        for (let i = 0; i < n - 1; i++) {
            const diff = arr[i + 1] - arr[i];
            
            /* Update the maximum section
            length and its index */
            const sectionLength = diff / (howMany[i] + 1);
            if (sectionLength > maxSection) {
                maxSection = sectionLength;
                maxInd = i;
            }
        }
        /* Insert the current gas 
        station into the section */
        howMany[maxInd]++;
    }

    //Find the maximum distance i.e. the answer
    let maxAns = -1;
    for (let i = 0; i < n - 1; i++) {
        const diff = arr[i + 1] - arr[i];
        const sectionLength = diff / (howMany[i] + 1);
        maxAns = Math.max(maxAns, sectionLength);
    }
    return maxAns;
    }
}

const arr = [1, 2, 3, 4, 5];
const k = 4;

// Create an instance of the Solution class
const sol = new Solution();

// Call the minimiseMaxDistance method and print the result
const ans = sol.minimiseMaxDistance(arr, k);
console.log(`The answer is: ${ans}`);


//Better
// Max Heap Implementation
class MaxHeap {
  constructor() {
    this.heap = [];
  }
  
  // Swap helper
  swap(i, j) {
    [this.heap[i], this.heap[j]] = [this.heap[j], this.heap[i]];
  }
  
  // Push element into heap
  push(pair) {
    this.heap.push(pair);
    this.bubbleUp(this.heap.length - 1);
  }
  
  // Bubble up element at idx
  bubbleUp(idx) {
    while (idx > 0) {
      let parent = Math.floor((idx - 1) / 2);
      // max-heap based on pair[0]
      if (this.heap[parent][0] >= this.heap[idx][0]) break;
      this.swap(parent, idx);
      idx = parent;
    }
  }
  
  // Pop max element
  pop() {
    if (this.heap.length === 0) return null;
    this.swap(0, this.heap.length - 1);
    const max = this.heap.pop();
    this.bubbleDown(0);
    return max;
  }
  
  // Bubble down element at idx
  bubbleDown(idx) {
    const length = this.heap.length;
    while (true) {
      let left = 2 * idx + 1;
      let right = 2 * idx + 2;
      let largest = idx;
      
      if (left < length && this.heap[left][0] > this.heap[largest][0]) {
        largest = left;
      }
      if (right < length && this.heap[right][0] > this.heap[largest][0]) {
        largest = right;
      }
      
      if (largest === idx) break;
      
      this.swap(largest, idx);
      idx = largest;
    }
  }
  
  // Peek max element
  top() {
    if (this.heap.length === 0) return null;
    return this.heap[0];
  }
}

class Solution {
  minimiseMaxDistance(arr, k) {
    const n = arr.length;
    const howMany = new Array(n - 1).fill(0);
    const pq = new MaxHeap();

    // Initialize max heap with initial distances and section indices
    for (let i = 0; i < n - 1; i++) {
      const dist = arr[i + 1] - arr[i];
      pq.push([dist, i]);
    }

    for (let gasStations = 1; gasStations <= k; gasStations++) {
      // Extract the max section distance
      const [maxDist, secInd] = pq.pop();

      howMany[secInd]++;

      // Calculate new section length after adding gas station
      const initialDist = arr[secInd + 1] - arr[secInd];
      const newSecLen = initialDist / (howMany[secInd] + 1);

      // Push updated section distance back into heap
      pq.push([newSecLen, secInd]);
    }

    // Return the smallest possible maximum distance
    return pq.top()[0];
  }
}

// Example usage:
const arr = [1, 2, 3, 4, 5];
const k = 4;

const sol = new Solution();
const ans = sol.minimiseMaxDistance(arr, k);
console.log("The answer is:", ans);



//Optimal

https://static.takeuforward.org/premium/Binary%20Search/FAQs/Minimise%20max%20distance%20to%20gas%20stations/1.png-WIczgrHb

https://static.takeuforward.org/premium/Binary%20Search/FAQs/Minimise%20max%20distance%20to%20gas%20stations/2.png-GnmcCvO9


class Solution {
    /* Function to calculate the number of 
    gas stations required for given distance*/
    numberOfGasStationsRequired(dist, arr) {
        
        // Size of the array
        const n = arr.length;
        let cnt = 0;
        for (let i = 1; i < n; i++) {
            
            /* Calculate number of gas stations
            needed between two points*/
            const numberInBetween = Math.floor((arr[i] - arr[i - 1]) / dist);
            
            // Adjust if exact distance fits perfectly
            if ((arr[i] - arr[i - 1]) === dist * numberInBetween) {
                cnt += numberInBetween - 1;
            } else 
                cnt += numberInBetween;
        }
        return cnt;
    }

    /* Function to minimize the maximum 
    distance between gas stations*/
    minimiseMaxDistance(arr, k) {
        const n = arr.length; 
        let low = 0;
        let high = 0;

        /* Find the maximum distance between
        consecutive gas stations*/
        for (let i = 0; i < n - 1; i++) {
            high = Math.max(high, arr[i + 1] - arr[i]);
        }

        const diff = 1e-6;
        /* Apply Binary search to find the
        minimum possible maximum distance*/
        while (high - low > diff) {
            const mid = (low + high) / 2.0;
            const cnt = this.numberOfGasStationsRequired(mid, arr);

            /* Adjust the search range based on
            the number of gas stations required*/
            if (cnt > k) {
                low = mid;
            } else {
                high = mid;
            }
        }

        // Return smallest maximum distance found
        return high;
    }
}

const arr = [1, 2, 3, 4, 5];
const k = 4;

// Create an instance of the Solution class
const sol = new Solution();

// Call the minimiseMaxDistance method and print the result
const ans = sol.minimiseMaxDistance(arr, k);
console.log(`The answer is: ${ans}`);
