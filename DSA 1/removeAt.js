class Node {
    constructor(value) {
        this.value = value;
        this.next = null;
    }
}

class LinkedList {
    constructor() {
        this.head = null;
        this.size = 0;
    }

    isEmpty() {
        return this.size === 0;
    }

    getSize() {
        return this.size;
    }

    append(value) {
        const node = new Node(value);
        if (this.isEmpty()) {
            this.head = node;
        } else {
            let curr = this.head;
            while (curr.next) {
                curr = curr.next;
            }
            curr.next = node;
        }
        this.size++;
    }

    removeAt(position) {
        if (position < 0 || position >= this.size) {
            console.log("Invalid position");
            return;
        }

        if (position === 0) {
            this.head = this.head.next; // Remove the head
        } else {
            let prev = null;
            let curr = this.head;
            let index = 0;

            while (index < position) {
                prev = curr;
                curr = curr.next;
                index++;
            }

            // Bypass the current node
            prev.next = curr.next;
        }

        this.size--;
    }

    print() {
        if (this.isEmpty()) {
            console.log("It is Empty...");
        } else {
            let curr = this.head;
            let lisVal = [];
            while (curr) {
                lisVal.push(curr.value);
                curr = curr.next;
            }
            console.log(lisVal.join(" -> "));
        }
    }
}

// Example usage
const list = new LinkedList();
list.append(10);
list.append(20);
list.append(30);
list.append(40);
list.append(50);

console.log("Initial list:");
list.print();

list.removeAt(2); // Remove the element at position 2
console.log("After removing element at position 2:");
list.print();
