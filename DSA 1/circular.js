class CircularNode {
    constructor(value) {
        this.value = value;
        this.next = null;
    }
}

class CircularLinkedList {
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
        const node = new CircularNode(value);
        if (this.isEmpty()) {
            this.head = node;
            node.next = node; 
        } else {
            let curr = this.head;
            while (curr.next !== this.head) {
                
                curr = curr.next;
            }
            curr.next = node;
            node.next = this.head;
        }
        this.size++;
    }

    print() {
        if (this.isEmpty()) {
            console.log("Empty list");
        } else {
            let curr = this.head;
            let listVal = [];
            do {
                listVal.push(curr.value);
                curr = curr.next;
            } while (curr !== this.head);
            console.log(listVal.join("->"));
        }
    }
}

const cList = new CircularLinkedList();
cList.append(10);
cList.append(20);
cList.print();
cList.append(30);
cList.print();


// class Node{
//     constructor(data){
//         this.data = data;
//         this.next = null;
//     }
// }

// class Link{
//     constructor(){
//         this.head = null;
//         this.tail = null
//     }
//     insert(data){
//         const newNode = new Node(data)
//         if(!this.head){
//             this.head = newNode;
//             this.tail = newNode;
//             return;
//         }
//         this.tail.next = newNode;
//         this.tail = newNode;
//         this.tail.next = this.head
//     }
    
//     isCircular(){
//         let slow = this.head;
//         let fast = this.head.next
//         while(fast && fast.next){
//             if(slow.data === fast.data){
//                 console.log("true")
//                 return;
//             }
//             slow = slow.next;
//             fast = fast.next.next;
//         }
//         console.log("false")
//     }
    
//     // display(){
//     //     let node = this.head;
//     //     while(node){
//     //         console.log(node.data);
//     //         node = node.next;
//     //     }
//     // }
// }

// const l = new Link();
// l.insert(1)
// l.insert(2)
// l.insert(3)
// l.insert(4)
// l.isCircular()
// // l.display()