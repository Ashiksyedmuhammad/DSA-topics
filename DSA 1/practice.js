class Node{
    constructor(value){
     this.value = value;
    this.next = null 
    }
}
class LinkedList{
    constructor(){
        this.head = null;
        this.size = 0
    }
    isEmpty(){
        return this.size === 0
    }
    getSize(){
        return this.size
    }
    append(value){
        const node = new Node(value)
        if(this.isEmpty()){
            this.head = node
        }else{
            let curr = this.head;
            while(curr.next){
                 curr = curr.next
            }
            curr.next = node
        }
        this.size++
    }
    middle(){
        let slow = this.head;
        let fast = this.head;
        while(fast!== null && fast.next !== null){
            slow = slow.next;
            fast = fast.next.next
        }
        return slow.value
    }
    // remove(){
    //     if(this.isEmpty()){
    //         console.log("MT...");
    //         return
    //     }
    //     if(this.size === 1){
    //         this.head = null;
    //         this.size--;
    //         return
    //     }
    //     let slow = this.head;
    //     let fast = this.head;
    //     let prev = null;
        
    //     while(fast !== null && fast.next !== null){
    //         prev = slow;
    //         slow = slow.next;
    //         fast = fast.next.next
    //     }
    //     if(prev){
    //         prev.next = slow.next
    //     }
    //     this.size--
    // }
    reverse(){
        let prev = null;
        let curr = this.head;
        while(curr){
            let next = curr.next;
            curr.next = prev;
            prev = curr ;
            curr = next
        }
        this.head = prev
    }
    print(){
        if(this.isEmpty()){
            console.log("it is empty...")
        }else{
            let curr = this.head;
            let listVal =[]
            while(curr){
                listVal.push(curr.value)
                curr = curr.next
            }
            console.log(listVal.join('->'))
        }
    }
}

let list = new LinkedList();
list.append(10)
list.print()
list.append(20)
list.print()
list.append(30)
list.print()
list.append(40)
list.print()
list.append(50)
list.print()
console.log("middle element is->",list.middle())

// list.remove()
// console.log("After removing the middle element...")
list.print()
list.reverse()
list.print()