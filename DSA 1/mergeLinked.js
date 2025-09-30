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

    merge(list3) {
        if (this.isEmpty()) {
            this.head = list3.head;
        } else if (!list3.isEmpty()) {
            let curr = this.head;
            while (curr.next) {
                curr = curr.next;
            }
            curr.next = list3.head;
        }
        this.size += list3.size;
    }

    print() {
        if (this.isEmpty()) {
            console.log("List is empty");
        } else {
            let curr = this.head;
            let listValues = [];
            while (curr) {
                listValues.push(curr.value);
                curr = curr.next;
            }
            console.log(listValues.join(" -> "));
        }
    }
}


const list1 = new LinkedList();
list1.append(1);
list1.append(3);
list1.append(5);
console.log("List 1:");
list1.print();

const list2 = new LinkedList();
list2.append(2);
list2.append(4);
list2.append(6);
console.log("List 2:");
list2.print();

list1.merge(list2);
console.log("Merged List:");
list1.print();
