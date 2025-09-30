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

    removeMiddle() {
        // if (this.isEmpty()) {
        //     console.log("It is Empty Now...");
        //     return;
        // }

        // if (this.size === 1) {
        //     this.head = null;
        //     this.size--;
        //     return;
        // }

        let slow = this.head;
        let fast = this.head;
        let prev = null;

        while (fast !== null && fast.next !== null) {
            prev = slow;
            slow = slow.next;
            fast = fast.next.next;
        }

        if (prev) {
            prev.next = slow.next; 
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

const list = new LinkedList();
list.append(10);
list.append(20);
list.append(30);
list.append(40);
list.append(50);
list.append(30);
console.log("Initial list:");
list.print();


list.removeMiddle();
console.log("After removing the middle element:");
list.print();
