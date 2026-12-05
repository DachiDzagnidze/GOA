class Queue {
    constructor(max) {
        this.data = new Array(max);
        this.max = max;
        this.start = 0;
        this.end = 0;
    }

    add(value) {
        if (this.end === this.max) {
            console.log("Queue savsea");
            return;
        }

        this.data[this.end] = value;
        this.end++;
    }

    remove() {
        if (this.empty()) {
            console.log("Queue carielia");
            return;
        }

        const value = this.data[this.start];
        this.start++;

        return value;
    }

    first() {
        if (this.empty()) {
            return;
        }

        return this.data[this.start];
    }

    empty() {
        return this.start === this.end;
    }
}

const q = new Queue(3);

q.add(10);
q.add(20);
q.add(30);

console.log(q.first());
console.log(q.remove());
console.log(q.first());
console.log(q.empty());