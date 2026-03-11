// What is a Stack?
// A Stack is a data structure that follows one rule:
// LIFO
// Last In First Out

// Stack has two main operations: 
// push - add an item to the top of the stack
// pop - remove an item from the top of the stack

Example operations:
push(3)
push(8)
push(2)

Stack:
2
8
3

Now pop 
pop() // returns 2   
Stack:
8
3

// stack in js code 
let stack = []

stack.push(3)
stack.push(8)
stack.push(2)

stack.pop()

// Where Stacks Are Used
// Stacks appear in many real systems:

// Back button:
// pop last page

// Undo button:
// pop last action

Operations:
push(4)
push(7)
push(1)
pop()
push(9)

step 1: push(4)
Stack:
4

step 2: push(7)
Stack:
7
4

step 3: push(1)
Stack:
1
7
4

step 4: pop()
Stack:
7
4

step 5: push(9)
Stack:
9
7
4  

opoeration:
push(5)
push(2)
push(8)
pop()
push(3)
pop()

Push 5
Stack 5
Push 2
Stack 2,5
Push 8 
Stack 8,2,5
pop()
Stack 2,5
Push 3,2,5
pop()
Stack 2,5


// Important Stack Insight
// Stacks always operate on one side only (the top).

// all operations are O(1) time complexity, because we only need to access the top of the stack.

// Stacks are extremely useful for problems like:
// Valid Parentheses
// Stacks track opening brackets and match them with closing ones.

// Final Rule for Stack Parentheses Problems

// When you see a closing bracket:
// 	1.	Check if stack is empty → invalid
// 	2.	Check if top matches correct type
// 	3.	If match → pop
// 	4.	If not → invalid

// pattern 
Pattern

// Binary Search -> fast search in sorted data
// Two Pointers -> pair problems
// Sliding Window -> subarrays / substrings
// Hashing -> fast lookup
// Divide & Conquer -> merge sort
// Stack -> nested structures


