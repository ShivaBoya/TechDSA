Introduction
This article serves as an introduction to some fundamental concepts in binary number manipulation, including binary number conversion, one's complement, and two's complement and many more concepts. These concepts are not only fundamental to understanding how computers work but also crucial for solving a variety of problems in computer science.

Having an understanding of binary numbers is extremely important in the field of computer science as everything stored in a computer is in the form of only 0s and 1s.

Binary Number Conversion

Decimal to Binary Conversion:
By repeatedly dividing a number by 2 and recording the result, decimal values can be transformed into binary
Example:
Converting 13 to its binary equivalent
Start with the decimal number 13.
Divide the number by 2 and record the remainder.
Repeat the division with the quotient until the number becomes 0.
  13 / 2 = 6 remainder 1
   6 / 2 = 3 remainder 0
   3 / 2 = 1 remainder 1
   1 / 2 = 0 remainder 1
To obtain the binary equivalent of 13, the remainders must be read from bottom to top, i.e., 1101.
So, the binary equivalent of 13 is 1101.

Pseudo Code:
Cpp

12345678910111213
Complexity Analysis:
Time Complexity: O(logN) Since the number is divided by 2 continuously.
Space Complexity: O(logN) Storing the bits.
Binary to Decimal Conversion:
Converting a binary number back to its decimal equivalent involves a reverse process.
Example:
Converting 1101 to its decimal equivalent
Start from the rightmost bit (least significant bit) and move to the left.
Each bit is multiplied by 2 raised to the power of its position index (starting from 0).
  1 * 2^0 = 1
  0 * 2^1 = 0
  1 * 2^2 = 4
  1 * 2^3 = 8
Summing these values will give the number, i.e., 1 + 0 + 4 + 8 = 13.
Hence, the decimal equivalent of the binary number 1101 is 13.

Pseudo Code:
Cpp

1234567891011121314
Complexity Analysis:
Time Complexity: O(n) Traversing every bit in the string.
Space Complexity: O(1) Couple of variables used.
Understanding One's Complement and Two's Complement

One's Complement
The one's complement of a binary number is obtained by flipping all the bits. For example, the one's complement of 13 (binary 1101) is:
  0000 1101 (binary of 13)
  1111 0010 (one's complement of 13)
Two's Complement
The two's complement is obtained by taking the one's complement of a number and then adding 1. For example, the two's complement of 13 (binary 1101) is:
Find the one's complement:
  0000 1101 (binary of 13)
  1111 0010 (one's complement of 13)
Add 1 to the one's complement:
  1111 0011
Bitwise Operators

AND Operator
The AND operator is denoted by & and performs a bitwise AND operation. If both corresponding bits are 1, the resulting bit is 1; otherwise, the resulting bit is 0.
Example: 13 & 7 is:
   13: 1101
   7: 0111
  & -------
   5: 0101
OR Operator
The OR operator is denoted by | and performs a bitwise OR operation. If either corresponding bit is 1, the resulting bit is 1; otherwise, the resulting bit is 0.
Example: 13 | 7 is:
   13: 1101
   7: 0111
   | --------
   15: 1111
XOR Operator
The XOR operator is denoted by ^ and performs a bitwise XOR operation. If the number of 1s in corresponding bit positions is odd, the resulting bit is 1; if even, the resulting bit is 0.
Example: 13 ^ 7 is:
   13: 1101
   7: 0111
   ^ --------
   10: 1010
NOT Operator
The NOT operator is denoted by ~ and flips all the bits in the number.
Example: ~5 is:
   5: 0000 0101
   ~5: 1111 1010 (which is -6 in two's complement)
Shift Operators
Right Shift (>>): Shifts the bits to the right, discarding the bits that fall off and filling the leftmost bits with zeros.
Example:    13 >> 1 = 1101 >> 1 = 0110 (binary of 6)
Left Shift (<<): Shifts the bits to the left, discarding the bits that fall off and filling the rightmost bits with zeros.
Example:    13 << 1 = 1101 << 1 = 11010 (binary of 26)
Bit Manipulation Tricks and Techniques

1. Swapping Two Numbers Without a Third Variable
Swapping two numbers can be efficiently done using the XOR operator, without the need for a temporary variable.
Example:
Given two numbers A = 5 and B = 6, swap them using XOR.
Step 1: A = A ^ B; (A becomes 3)
Step 2: B = A ^ B; (B becomes 5)
Step 3: A = A ^ B; (A becomes 6)
The numbers are swapped: A = 6, B = 5.