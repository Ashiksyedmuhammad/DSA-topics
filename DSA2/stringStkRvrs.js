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
        return console.log(this.items.toString())
    };
}

function reverse(str){
    const stack = new Stack();

    for(let char of str){
        stack.push(char)
    };

    let reversedString = "";

    while(!stack.isEmpty()){
        reversedString += stack.pop()
    }
    return reversedString;
};

console.log(reverse('hello'));

