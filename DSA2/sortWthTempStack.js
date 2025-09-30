class Stack {
    constructor() {
        this.items = [];
    }

    push(element) {
        this.items.push(element);
    }

    pop() {
        return this.items.pop();
    }

    peek() {
        return this.items[this.items.length - 1];
    }

    isEmpty() {
        return this.items.length === 0;
    }

    size() {
        return this.items.length;
    };
    print(){
        return console.log(this.items.toString());
        
    }
}

function sort(stack){
    let tempStack  =  new Stack()
    while(!stack.isEmpty()){
        let temp = stack.pop();
        while(!tempStack.isEmpty() && temp < tempStack.peek()){
            stack.push(tempStack.pop())
        };
        tempStack.push(temp)
    }
    return tempStack
}

const stack = new Stack();
stack.push(11);
stack.push(14);
stack.push(16);
stack.push(10);
stack.push(15);
stack.push(12);
stack.push(13);
stack.print();
console.log(sort(stack));
