// class Stack{
//     constructor(){
//         this.item = []
//     };
//     push(element){
//         this.item.push(element)
//     };
//     pop(){
//         return this.item.pop()
//     };
//     peek(){
//         return this.item[this.item.length-1]
//     };
//     isEmpty(){
//         return this.item.length === 0
//     };
//     size(){
//         return this.item.length
//     };
//     print(){
//         return console.log(this.item.toString())
//     };
//     middle() {
//         const middleIndex = Math.floor(this.size() / 2);
//         const temp = [];
//         let middleElement;

//         for (let i = 0; i < middleIndex; i++) {
//             temp.push(this.pop());
//         }

//         middleElement = this.peek();

//         while (temp.length > 0) {
//             this.push(temp.pop());
//         }

//         return middleElement;
//     }
// };

// const s = new Stack();
// s.push(10);
// s.push(15);
// s.push(30);
// s.print();
// console.log('middle element is:',s.middle())

// Remove middle of The stack...

class Stack{
    constructor(){
        this.item = []
    };
    push(el){
        this.item.push(el)
    }
    pop(){
        return this.item.pop()
    };
    peek(){
        return this.item[this.item.length-1]
    };
    isEmpty(){
        return this.item.length === 0;
    };
    size(){
        return this.item.length
    };
    print(){
        return console.log(this.item.toString());
        
    }
    removeMiddle(){
        let mid = Math.floor(this.size()/2);
        let temp = [];

        for(let i=0;i<mid;i++){
            temp.push(this.pop())
        }
        this.pop();

        while(temp.length > 0){
            this.push(temp.pop())
        }
    }
}


const stack = new Stack();
stack.push(10);
stack.push(11);
stack.push(12);
stack.push(13);
stack.push(14);
stack.push(15);
stack.push(16);

stack.print(); 
stack.removeMiddle();
stack.print(); 
