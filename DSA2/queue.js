class Queue {
    constructor(){
        this.item = []
    };
    enqueue(element){
        this.item.push(element)
    };
    dequeue(){
        return this.item.shift()
    };
    peek(){
        return this.item[0]
    }
    isEmpty(){
        return this.item.length === 0
    }
    size(){
        return this.item.length
    }
};
const queue = new Queue();
queue.enqueue(10);
queue.enqueue(20);
queue.enqueue(30);
console.log(queue.item)
console.log(queue.dequeue()); 
console.log(queue.peek());    
console.log(queue.isEmpty()); 
console.log(queue.size());  