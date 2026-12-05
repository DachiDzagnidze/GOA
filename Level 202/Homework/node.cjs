class Node {
    constructor(data) {
        this.data = data;
        this.next = null;
    }
}

class LinkedList {
    constructor() {
        this.head = null;
    }

    // Add to end
    append(data) {
        const newNode = new Node(data);

        if (this.head === null) {
            this.head = newNode;
            return;
        }

        let current = this.head;
        while (current.next !== null) {
            current = current.next;
        }

        current.next = newNode;
    }

    // Print list
    printList() {
        let current = this.head;
        let result = "";

        while (current !== null) {
            result += current.data + " -> ";
            current = current.next;
        }

        result += "null";
        console.log(result);
    }

    // Delete by value
    delete(value) {
        if (this.head === null) return;

        // if head is the one to delete
        if (this.head.data === value) {
            this.head = this.head.next;
            return;
        }

        let current = this.head;

        while (current.next !== null && current.next.data !== value) {
            current = current.next;
        }

        if (current.next === null) return; // not found

        current.next = current.next.next;
    }
}