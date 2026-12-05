// 1) Min Stack (LeetCode 155)
class MinStack {
  constructor() {
    this.stack = [];
    this.minStack = [];
  }

  push(val) {
    this.stack.push(val);
    const min =
      this.minStack.length === 0
        ? val
        : Math.min(val, this.minStack[this.minStack.length - 1]);
    this.minStack.push(min);
  }

  pop() {
    this.stack.pop();
    this.minStack.pop();
  }

  top() {
    return this.stack[this.stack.length - 1];
  }

  getMin() {
    return this.minStack[this.minStack.length - 1];
  }
}

// 2) Remove All Adjacent Duplicates In String (LeetCode 1047)
function removeDuplicates(s) {
  const stack = [];
  for (const ch of s) {
    if (stack.length > 0 && stack[stack.length - 1] === ch) {
      stack.pop();
    } else {
      stack.push(ch);
    }
  }
  return stack.join("");
}

// 3) Design a Stack With Increment Operation (LeetCode 1381)
class CustomStack {
  constructor(maxSize) {
    this.maxSize = maxSize;
    this.stack = [];
  }

  push(x) {
    if (this.stack.length < this.maxSize) {
      this.stack.push(x);
    }
  }

  pop() {
    if (this.stack.length === 0) return -1;
    return this.stack.pop();
  }

  increment(k, val) {
    const limit = Math.min(k, this.stack.length);
    for (let i = 0; i < limit; i++) {
      this.stack[i] += val;
    }
  }
}

// ტესტირება
const minStack = new MinStack();
minStack.push(-2);
minStack.push(0);
minStack.push(-3);
console.log("MinStack getMin:", minStack.getMin());
minStack.pop();
console.log("MinStack top:", minStack.top(), "getMin:", minStack.getMin());

console.log("Remove Duplicates ('abbaca'):", removeDuplicates("abbaca"));

const customStack = new CustomStack(3);
customStack.push(1);
customStack.push(2);
customStack.increment(5, 100);
console.log("CustomStack pop:", customStack.pop(), customStack.pop());
