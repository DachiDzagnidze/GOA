
class Node {
    constructor(value) {
        this.value = value;
        this.next = null;
        this.prev = null;
    }
}

class DoublyLinkedList {
    constructor() {
        this.head = null;
        this.tail = null;
    }

    // Add at the end
    append(value) {
        let node = new Node(value);

        if (!this.head) {
            this.head = node;
            this.tail = node;
            return;
        }

        this.tail.next = node;
        node.prev = this.tail;
        this.tail = node;
    }

    // Add at the beginning
    prepend(value) {
        let node = new Node(value);

        if (!this.head) {
            this.head = node;
            this.tail = node;
            return;
        }

        node.next = this.head;
        this.head.prev = node;
        this.head = node;
    }

    // Delete a node
    delete(value) {
        let current = this.head;

        while (current) {
            if (current.value === value) {
                if (current === this.head) {
                    this.head = current.next;
                }

                if (current === this.tail) {
                    this.tail = current.prev;
                }

                if (current.prev) {
                    current.prev.next = current.next;
                }

                if (current.next) {
                    current.next.prev = current.prev;
                }

                return true;
            }

            current = current.next;
        }

        return false;
    }

    // Search
    search(value) {
        let current = this.head;

        while (current) {
            if (current.value === value) {
                return true;
            }

            current = current.next;
        }

        return false;
    }

    // Print forward
    printForward() {
        let current = this.head;

        while (current) {
            console.log(current.value);
            current = current.next;
        }
    }

    // Print backward
    printBackward() {
        let current = this.tail;

        while (current) {
            console.log(current.value);
            current = current.prev;
        }
    }
}


// Testing

let list = new DoublyLinkedList();

list.append(10);
list.append(20);
list.append(30);

list.prepend(5);

list.printForward();

console.log("Search:", list.search(20));

list.delete(20);

console.log("After delete:");
list.printForward();

console.log("Backward:");
list.printBackward();
