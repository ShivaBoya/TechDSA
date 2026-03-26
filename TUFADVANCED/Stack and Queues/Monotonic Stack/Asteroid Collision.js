// Asteroid Collision
// 100
// Medium
// Companies
// Hint
// IFQ
// Given an array of integers asteroids, where each integer represents an asteroid in a row, determine the state of the asteroids after all collisions. In this array, the absolute value represents the size of the asteroid, and the sign represents its direction (positive meaning right and negative meaning left). All asteroids move at the same speed.



// When two asteroids meet, the smaller one will explode. If they are the same size, both will explode. Asteroids moving in the same direction will never meet.


// Examples:
// Input: asteroids = [2, -2]

// Output: []

// Explanation: The asteroid with size 2 and the one with size -2 collide, exploding each other.

// Input: asteroids = [10, 20, -10]

// Output: [10, 20]

// Explanation: The asteroid with size 20 and the one with size -10 collide, resulting in the remaining asteroid with size 20. The asteroids with sizes 10 and 20 never collide.

// Input: asteroids = [10, 2, -5]

// Output:
// []
// [10, -5]
// [10]
// [-2]

// Submit
// Constraints:
// ·  2 <= asteroids.length <= 105

// ·  -106 <= asteroids[i] <= 106

// ·  asteroids[i] != 0


// Similar Problems

// Hint 1
// Iterate through the list, pushing positive asteroids onto a stack since they are moving right.

// Hint 2
// When encountering a negative asteroid, check against the stack. If the top of the stack is a positive asteroid, simulate a collision. If the negative asteroid survives, continue checking until it is either destroyed or pushed onto the stack. The stack maintains the final state of the surviving asteroids.


https://static.takeuforward.org/premium/Stack%20and%20Queues/Monotonic%20Stack/Asteroid%20Collision/1.png-yW6A8Q0e
https://static.takeuforward.org/premium/Stack%20and%20Queues/Monotonic%20Stack/Asteroid%20Collision/2.png-p8Hp3ePZ
https://static.takeuforward.org/premium/Stack%20and%20Queues/Monotonic%20Stack/Asteroid%20Collision/3.png-DvdULhdI
https://static.takeuforward.org/premium/Stack%20and%20Queues/Monotonic%20Stack/Asteroid%20Collision/4.png-mVMC5ax9
https://static.takeuforward.org/premium/Stack%20and%20Queues/Monotonic%20Stack/Asteroid%20Collision/5.png-Y93yCtuv

class Solution {

    /* Function to determine the state of 
    asteroids after all collisions */
    asteroidCollision(asteroids) {
        
        // Size of the array
        let n = asteroids.length;
        
        // List implementation of stack
        let st = [];
        
        // Traverse all the asteroids
        for (let i = 0; i < n; i++) {
            
            /* Push the asteroid in stack if a 
            right moving asteroid is seen */
            if (asteroids[i] > 0) {
                st.push(asteroids[i]);
            }
            
            /* Else if the asteroid is moving 
            left, perform the collisions */
            else {
                
                /* Until the right moving asteroids are 
                smaller in size, keep on destroying them */ 
                while (st.length > 0 && st[st.length - 1] > 0 && 
                       st[st.length - 1] < Math.abs(asteroids[i])) {
                    
                    // Destroy the asteroid
                    st.pop();
                }
                
                /* If there is right moving asteroid 
                which is of same size */
                if (st.length > 0 && 
                    st[st.length - 1] == Math.abs(asteroids[i])) {
                    
                    // Destroy both the asteroids
                    st.pop();
                }
                
                /* Otherwise, if there is no left
                moving asteroid, the right moving 
                asteroid will not be destroyed */
                else if (st.length == 0 ||
                         st[st.length - 1] < 0){
                    
                    // Storing the array in final state
                    st.push(asteroids[i]);
                }
            }
        }
        
        // Return the final state of asteroids
        return st;
    }
}

// Main function to test the solution
const arr = [10, 20, -10];

/* Creating an instance of 
Solution class */
const sol = new Solution(); 

/* Function call to determine the state of 
asteroids after all collisions */
const ans = sol.asteroidCollision(arr);

console.log("The state of asteroids after collisions is:", ans);




// Complexity Analysis:
// Time Complexity: O(N) (where N is the size of the asteroids array)

// Traversing all the asteroids takes O(N) time.