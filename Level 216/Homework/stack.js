class Stack {
    constructor() {
        this.items = [];
    }

    push(item) {
        this.items.push(item);
    }

    pop() {
        return this.items.pop();
    }

    peek() {
        return this.items[this.items.length - 1];
    }

    size() {
        return this.items.length;
    }

    isEmpty() {
        return this.items.length === 0;
    }
}


// ==================== 1 ====================

console.log("\n========== 1. STACK ==========\n");

const stack1 = new Stack();

stack1.push(10);
stack1.push(20);
stack1.push(30);

console.log("zeda elementi:", stack1.peek());
console.log("elementebis raodenoba", stack1.size());
console.log("carielia?:", stack1.isEmpty());


// ==================== 2 ====================

console.log("\n========== 2. POP ==========\n");

const stack2 = new Stack();

stack2.push(5);
stack2.push(10);
stack2.push(15);
stack2.push(20);
stack2.push(25);

stack2.pop();
stack2.pop();

console.log(stack2.items);


// ==================== 4 ====================

console.log("\n========== 4. PEEK ==========\n");

const stack3 = new Stack();

stack3.push(100);
console.log("After push(100) → peek():", stack3.peek());

stack3.push(200);
console.log("After push(200) → peek():", stack3.peek());

stack3.push(300);
console.log("After push(300) → peek():", stack3.peek());

stack3.push(400);
console.log("After push(400) → peek():", stack3.peek());


// ==================== 6 ====================

console.log("\n========== 6. EVEN NUMBERS ==========\n");

const stack4 = new Stack();

const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

for (const number of numbers) {
    if (number % 2 === 0) {
        stack4.push(number);
    }
}

console.log(stack4.items);