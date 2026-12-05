// სრულყოფილი Queue (რიგი - FIFO: First In, First Out) იმპლემენტაცია
class Node {
  constructor(value) {
    this.value = value;
    this.next = null;
  }
}

class Queue {
  constructor() {
    this.front = null;
    this.back = null;
    this.length = 0;
  }

  // ელემენტის დამატება რიგის ბოლოში - O(1)
  enqueue(value) {
    const newNode = new Node(value);
    if (this.isEmpty()) {
      this.front = newNode;
      this.back = newNode;
    } else {
      this.back.next = newNode;
      this.back = newNode;
    }
    this.length++;
    return this;
  }

  // ელემენტის ამოღება რიგის თავიდან - O(1)
  dequeue() {
    if (this.isEmpty()) return null;
    const removed = this.front;
    this.front = this.front.next;
    if (!this.front) {
      this.back = null;
    }
    this.length--;
    return removed.value;
  }

  // პირველი ელემენტის ნახვა ამოღების გარეშე - O(1)
  peek() {
    return this.isEmpty() ? null : this.front.value;
  }

  isEmpty() {
    return this.length === 0;
  }

  size() {
    return this.length;
  }

  clear() {
    this.front = null;
    this.back = null;
    this.length = 0;
  }

  print() {
    const values = [];
    let current = this.front;
    while (current) {
      values.push(current.value);
      current = current.next;
    }
    console.log("Queue:", values.join(" <- "));
  }
}

// ტესტირება
const q = new Queue();
q.enqueue("Nika").enqueue("Luka").enqueue("Ana");
q.print();
console.log("Peek:", q.peek());
console.log("Dequeue:", q.dequeue());
q.print();
console.log("Size:", q.size());
