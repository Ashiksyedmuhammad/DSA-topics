class Node{
    constructor(value){
        this.value = value ;
        this.next = null;
    }
}
class LinkedList{
    constructor(){
        this.head = null;
        this.size = 0
    }
    isEmpty(){
        return this.size == 0
    }
    getSize(){
        return this.size
    }
    prepend(value){
        const node = new Node(value)
        if(this.isEmpty()){
        this.head = node          
        }else{
            node.next = this.head;
            this.head = node
        }
        this.size++
    }
    insert(value,index){
        if(index < 0 || index > this.size){
            return null
        }else{
            const node = new Node(value);
            if(index == 0){
            this.prepend(value)
            }else{
                let prev = this.head;

                for(let i=0;i<index-1;i++){
                    prev = prev.next;
                }
                node.next = prev.next;
                prev.next = node
            }
            this.size++
        }
    }
    sum(){
        if(this.isEmpty()) return 0;
        // else{
            let curr = this.head;
            let total = 0;
            while(curr){
                total += curr.value;
                curr = curr.next
            }
            return total
        // }
    }

    // sum of odd o even numbers
    // sum(){
    //     if(this.isEmpty()) return 0;
    //     else{
    //         let curr = this.head;
    //         let total = 0;
    //         while(curr){
    //             if(curr.value %2 !== 0){
    //                 total += curr.value;

    //             }
    //             curr = curr.next
    //         }
    //         return total
    //     }
    // }

    print(){
        if(this.isEmpty()){
            console.log("it is Emptyeeee");
            
        }else{
            let curr = this.head;
            let listVal = [];
            while(curr){
                listVal.push(curr.value)
                curr = curr.next;
            }
            console.log(listVal.join('->'));
            
        }
    }
}

let list = new LinkedList();
list.prepend(10);
list.prepend(10) 
list.prepend(20);
list.print()

list.insert(15,2);
list.print()
list.insert(35,0);
list.print();
list.insert(5,5);
list.print()

console.log("SUM:",list.sum());
