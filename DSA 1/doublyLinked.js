// class Node {
//     constructor(value) {
//         this.value = value;
//         this.next = null;
//         // Additional pointer for the previous node
//         this.prev = null; 
//     }
// }

// class DoublyLinkedList {
//     constructor() {
//         this.head = null;
//         this.tail = null;
//         this.size = 0;
//     }

//     isEmpty() {
//         return this.size === 0;
//     }

//     getSize() {
//         return this.size;
//     }

//     append(value) {
//         const node = new Node(value);
//         if (this.isEmpty()) {
//             this.head = node;
//             this.tail = node;
//         } else {
//             this.tail.next = node;
//             node.prev = this.tail;
//             this.tail = node;
//         }
//         this.size++;
//     }

//     reverse() {
//         let curr = this.head;
//         let temp = null;
        
//         // Swap next and prev pointers for each node
//         while (curr) {
//             temp = curr.prev;
//             curr.prev = curr.next;
//             curr.next = temp;
//             curr = curr.prev; // Move to the next node (previously the next one)
//         }

//         // Swap head and tail
//         if (temp) {
//             this.head = temp.prev;
//         }
//     }

//     print() {
//         if (this.isEmpty()) {
//             console.log("The list is empty.");
//         } else {
//             let curr = this.head;
//             const values = [];
//             while (curr) {
//                 values.push(curr.value);
//                 curr = curr.next;
//             }
//             console.log(values.join(" <-> "));
//         }
//     }
// }

// const list = new DoublyLinkedList();
// list.append(10);
// list.append(20);
// list.append(30);

// console.log("Original Doubly Linked List:");
// list.print();

// // list.reverse();

// // console.log("Reversed Doubly Linked List:");
// // list.print();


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
            this.tail = node;
        } else {
            this.tail.next = node;
            node.prev = this.tail;
            this.tail = node;
        }
        this.size++;
    }

    remove(value) {
        if (this.isEmpty()) {
            console.log("The list is empty. Nothing to remove.");
            return;
        }

        let curr = this.head;

       
        while (curr) {
            if (curr.value === value) {
                
                if (curr === this.head) {
                
                    this.head = curr.next;
                    if (this.head) {
                        this.head.prev = null;
                    }
                } else if (curr === this.tail) {
                    
                    this.tail = curr.prev;
                    if (this.tail) {
                        this.tail.next = null;
                    }
                } else {
                    
                    curr.prev.next = curr.next;
                    curr.next.prev = curr.prev;
                }

                this.size--;
                console.log(`Removed value: ${value}`);
                return;
            }
            curr = curr.next;
        }

        console.log(`Value ${value} not found in the list.`);
    }

    print() {
        if (this.isEmpty()) {
            console.log("The list is empty.");
        } else {
            let curr = this.head;
            const values = [];
            while (curr) {
                values.push(curr.value);
                curr = curr.next;
            }
            console.log(values.join(" <-> "));
        }
    }
}

const list = new DoublyLinkedList();
list.append(10);
list.append(20);
list.append(30);

console.log("Original Doubly Linked List:");
list.print();

list.remove(20);
console.log("After removing 20:");
list.print();

list.remove(10);
console.log("After removing 10:");
list.print();

list.remove(40);
console.log("After trying to remove a non-existing value (40):");
list.print();
