// class Node{
//     constructor(value){
//         this.value = value;
//         this.next = null;
//     }
// }
// class LinkedList{
//     constructor(){
//         this.head = null;
//         this.size = 0;
//     }
//     isEmpty(){
//         return this.size === 0
//     }
//     getSize(){
//         return this.size
//     }
//     prepend(value){
//         const node = new Node(value)
//         if(this.isEmpty()){
//             this.head = node
//         }else{
//             node.next = this.head;
//             this.head = node
//         }
//         this.size++;
//     }
//     print(){
//         if(this.isEmpty()){
//             console.log("emptyyyyy");
//         }else{
//             let curr = this.head;
//             let listValue  = []
//             while(curr){
//                 listValue.push(curr.value);
//                 curr = curr.next
//             }
//             console.log(listValue.join('->'))
            
//         }
//     }
// }

// const list =  new LinkedList()
// list.prepend(10)
// list.prepend(20)
// list.prepend(30)
// list.prepend(50)

// list.print()

class Node{
    constructor(value){
        this.value = value;
        this.next = null;
    }
}

class LinkedList{
    constructor(){
        this.head = null;
        this.size = 0
    }
    isEmpty(){
        return this.size === 0;
    }
    getSize(){
        return this.size
    }
    prepend(value){
        const node = new Node(value);
        if(this.isEmpty()){
            this.head = node
        }else{
            node.next = this.head;
            this.head = node
        }
        this.size++
    }

    append(value){
        const node = new Node(value);
        if(this.isEmpty()){
            this.head = node
        }else{
            let curr = this.head;
            while(curr.next){
                curr = curr.next;

            }
            curr.next = node
        }
            this.size++
    }
    print(){
        if(this.isEmpty()){
            console.log("Is it Emptyeeei");
        }else{
            let curr = this.head;
            let listVal = []
            while(curr){
                listVal.push(curr.value);
                curr = curr.next
            }
            console.log(listVal.join('->'));
            
        }
    }
}

const list = new LinkedList();
list.prepend(10);
list.prepend(20); 
list.prepend(30);
list.print()

list.append(10)
list.append(20)
list.append(30)
list.print()