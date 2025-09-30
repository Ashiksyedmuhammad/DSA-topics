class Queue {
    constructor(){
        this.item = [];
    }
    enqueue(element){
        this.item.push(element);
    }
    dequeue(){
        return this.item.shift();
    }
    peek(){
        return this.item[0];
    }
    isEmpty(){
        return this.item.length === 0;
    }
    size(){
        return this.item.length;
    }
}

class StackWithQueue {
    constructor() {
        this.q = new Queue();
    }

    push(el) {
        let size = this.q.size();
        this.q.enqueue(el);

        // Rotate the queue to move the last added element to the front
        while (size > 0) {
            this.q.enqueue(this.q.dequeue());
            size--;
        }
    }

    pop() {
        if (this.q.isEmpty()) {
            return "Stack is empty";
        }
        return this.q.dequeue();
    }

    peek() {
        if (this.q.isEmpty()) {
            return "Stack is empty";
        }
        return this.q.peek();
    }

    isEmpty() {
        return this.q.isEmpty();
    }

    size() {
        return this.q.size();
    }

    print() {
        console.log(this.q.item.toString());
    }
}


const stack = new StackWithQueue();
stack.push(10);
stack.push(20);
stack.push(30);
console.log(stack.pop()); // 30
console.log(stack.peek()); // 20
console.log(stack.pop()); // 20
console.log(stack.isEmpty()); // false
console.log(stack.pop()); // 10
console.log(stack.isEmpty()); // true
