// ============================================================
// 1. Singly Linked List (ცალმხრივი ბმული სია) - ბოლომდე გაკეთებული
// ============================================================
class SinglyNode {
  constructor(value) {
    this.value = value;
    this.next = null;
  }
}

class SinglyLinkedList {
  constructor() {
    this.head = null;
    this.tail = null;
    this.length = 0;
  }

  isEmpty() {
    return this.length === 0;
  }

  size() {
    return this.length;
  }

  // ბოლოში დამატება
  append(value) {
    const newNode = new SinglyNode(value);
    if (this.isEmpty()) {
      this.head = newNode;
      this.tail = newNode;
    } else {
      this.tail.next = newNode;
      this.tail = newNode;
    }
    this.length++;
    return this;
  }

  // თავში დამატება
  prepend(value) {
    const newNode = new SinglyNode(value);
    if (this.isEmpty()) {
      this.head = newNode;
      this.tail = newNode;
    } else {
      newNode.next = this.head;
      this.head = newNode;
    }
    this.length++;
    return this;
  }

  // კონკრეტულ ინდექსზე ჩასმა
  insertAt(index, value) {
    if (index < 0 || index > this.length) {
      throw new Error("Index out of bounds");
    }
    if (index === 0) return this.prepend(value);
    if (index === this.length) return this.append(value);

    const newNode = new SinglyNode(value);
    let current = this.head;
    for (let i = 0; i < index - 1; i++) {
      current = current.next;
    }
    newNode.next = current.next;
    current.next = newNode;
    this.length++;
    return this;
  }

  // კონკრეტული ინდექსიდან წაშლა
  removeAt(index) {
    if (index < 0 || index >= this.length) {
      return null;
    }
    let removedNode;
    if (index === 0) {
      removedNode = this.head;
      this.head = this.head.next;
      if (this.length === 1) this.tail = null;
    } else {
      let current = this.head;
      for (let i = 0; i < index - 1; i++) {
        current = current.next;
      }
      removedNode = current.next;
      current.next = removedNode.next;
      if (index === this.length - 1) this.tail = current;
    }
    this.length--;
    return removedNode.value;
  }

  // მნიშვნელობით წაშლა
  removeValue(value) {
    const index = this.indexOf(value);
    if (index === -1) return null;
    return this.removeAt(index);
  }

  // ძებნა (ინდექსის დაბრუნება)
  indexOf(value) {
    let current = this.head;
    let index = 0;
    while (current) {
      if (current.value === value) return index;
      current = current.next;
      index++;
    }
    return -1;
  }

  // სიის შემობრუნება
  reverse() {
    let prev = null;
    let current = this.head;
    this.tail = this.head;
    while (current) {
      const next = current.next;
      current.next = prev;
      prev = current;
      current = next;
    }
    this.head = prev;
    return this;
  }

  print() {
    const values = [];
    let current = this.head;
    while (current) {
      values.push(current.value);
      current = current.next;
    }
    console.log("Singly:", values.join(" -> ") + " -> null");
  }
}

// ============================================================
// 2. Doubly Linked List (ორმხრივი ბმული სია)
// ============================================================
class DoublyNode {
  constructor(value) {
    this.value = value;
    this.prev = null;
    this.next = null;
  }
}

class DoublyLinkedList {
  constructor() {
    this.head = null;
    this.tail = null;
    this.length = 0;
  }

  append(value) {
    const newNode = new DoublyNode(value);
    if (!this.head) {
      this.head = newNode;
      this.tail = newNode;
    } else {
      newNode.prev = this.tail;
      this.tail.next = newNode;
      this.tail = newNode;
    }
    this.length++;
  }

  prepend(value) {
    const newNode = new DoublyNode(value);
    if (!this.head) {
      this.head = newNode;
      this.tail = newNode;
    } else {
      newNode.next = this.head;
      this.head.prev = newNode;
      this.head = newNode;
    }
    this.length++;
  }

  printForward() {
    const values = [];
    let current = this.head;
    while (current) {
      values.push(current.value);
      current = current.next;
    }
    console.log("Doubly (Forward):", values.join(" <-> "));
  }

  printBackward() {
    const values = [];
    let current = this.tail;
    while (current) {
      values.push(current.value);
      current = current.prev;
    }
    console.log("Doubly (Backward):", values.join(" <-> "));
  }
}

// ============================================================
// 3. Circular Singly Linked List (წრიული ცალმხრივი ბმული სია)
// ============================================================
class CircularSinglyLinkedList {
  constructor() {
    this.head = null;
    this.tail = null;
    this.length = 0;
  }

  append(value) {
    const newNode = new SinglyNode(value);
    if (!this.head) {
      this.head = newNode;
      this.tail = newNode;
      newNode.next = this.head;
    } else {
      this.tail.next = newNode;
      this.tail = newNode;
      this.tail.next = this.head;
    }
    this.length++;
  }

  print() {
    if (!this.head) return console.log("Circular Singly: empty");
    const values = [];
    let current = this.head;
    do {
      values.push(current.value);
      current = current.next;
    } while (current !== this.head);
    console.log("Circular Singly:", values.join(" -> ") + " -> (back to head)");
  }
}

// ============================================================
// 4. Circular Doubly Linked List (წრიული ორმხრივი ბმული სია)
// ============================================================
class CircularDoublyLinkedList {
  constructor() {
    this.head = null;
    this.tail = null;
    this.length = 0;
  }

  append(value) {
    const newNode = new DoublyNode(value);
    if (!this.head) {
      this.head = newNode;
      this.tail = newNode;
      newNode.next = this.head;
      newNode.prev = this.tail;
    } else {
      newNode.prev = this.tail;
      newNode.next = this.head;
      this.tail.next = newNode;
      this.head.prev = newNode;
      this.tail = newNode;
    }
    this.length++;
  }

  printForward() {
    if (!this.head) return console.log("Circular Doubly: empty");
    const values = [];
    let current = this.head;
    do {
      values.push(current.value);
      current = current.next;
    } while (current !== this.head);
    console.log("Circular Doubly (Forward):", values.join(" <-> ") + " <-> (head)");
  }
}

// ============================================================
// ტესტირება
// ============================================================
console.log("--- 1. Singly Linked List ---");
const sll = new SinglyLinkedList();
sll.append(10).append(20).append(30).prepend(5).insertAt(2, 15);
sll.print();
console.log("Index of 20:", sll.indexOf(20));
sll.removeValue(15);
sll.print();
sll.reverse();
sll.print();

console.log("\n--- 2. Doubly Linked List ---");
const dll = new DoublyLinkedList();
dll.append("A");
dll.append("B");
dll.prepend("Start");
dll.printForward();
dll.printBackward();

console.log("\n--- 3. Circular Singly Linked List ---");
const csll = new CircularSinglyLinkedList();
csll.append(1);
csll.append(2);
csll.append(3);
csll.print();

console.log("\n--- 4. Circular Doubly Linked List ---");
const cdll = new CircularDoublyLinkedList();
cdll.append("X");
cdll.append("Y");
cdll.append("Z");
cdll.printForward();
