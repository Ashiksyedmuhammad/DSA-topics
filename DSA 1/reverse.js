// class Node{
//     constructor(value){
//         this.value = value;
//         this.next = null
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
//     append(value){
//         const node = new Node(value);
//         if(this.isEmpty()){
//             this.head = node
//         }else{
//             let curr = this.head;
//             while(curr.next){
//                 curr = curr.next
//             }
//             curr.next = node
//         }
//         this.size++;
//     }
//     reverse(){
//         let prev = null;
//         let curr = this.head;
//         while(curr){
//             let next = curr.next;
//             curr.next = prev;
//             prev = curr;
//             curr = next
//         }
//         this.head = prev
//     }
//     print(){
//         if(this.isEmpty()){
//             console.log("emptyeeee here")
//         }else{
//             let curr = this.head;
//             let listVal = [];
//             while(curr){
//                 listVal.push(curr.value)
//                 curr = curr.next
//             }
//             console.log(listVal.join('->'))
//         }
//     }
// }

// const list = new LinkedList();
// list.append(10);
// list.append(20);
// list.print()
// list.append(30);
// list.print()
// list.append(40);
// list.print()
// list.append(40);
// list.append(50)
// list.print()
// list.reverse()
// list.print()
