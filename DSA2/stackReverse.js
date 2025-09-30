class Stack{
    constructor(){
        this.item = []
    };
    isEmpty(){
        return this.item.length === 0
    };
    push(value){
        this.item.push(value)
    }
    pop(){
        return this.item.pop()
    }
    peek(){
        return this.item[this.item.length-1]
    }
    print(){
        return console.log(this.item.toString());
        
    };
   reverse(){
    let temp = [];
    while(!this.isEmpty()){
        temp.push(this.pop())
     };
     for(let val of temp){
        this.push(val)
     }
   }
}
const stack =new Stack()
stack.push(10);
stack.push(11);
stack.push(12);
stack.push(13);
stack.push(14);
stack.push(15);
stack.print()
stack.reverse()
stack.print()


