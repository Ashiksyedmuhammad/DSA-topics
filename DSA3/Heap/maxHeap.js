class MaxHeap{
    constructor(){
        this.heap = []
    };
    swap(i,j){
        [this.heap[i], this.heap[j]] = [this.heap[j], this.heap[i]]
    };
    insert(value){
        this.heap.push(value);
        this.heapifyUp()
    };

    heapifyUp(){
        let index = this.heap.length-1;
        while(index > 0 ){
            let parentIndex = Math.floor((index-1) /2 );
            if(this.heap[parentIndex] < this.heap[index]){
                this.swap(parentIndex, index);
                index = parentIndex;
            }else{
                break
            }
        }
    };
    heapifyDown(){
        let index = 0;
        while(true){
            let leftChild = 2* index +1;
            let rightChild = 2* index +2;
            let largest = index;

            if(leftChild < this.heap.length && this.heap[leftChild] > this.heap[largest]){
                largest= leftChild
            };
            if(rightChild < this.heap.length && this.heap[rightChild] > this.heap[largest]){
                largest = rightChild
            };
            if(largest !== index){
                this.swap(index, largest);
                index = largest
            }else{
                break
            }
        }
    };
    remove(){
        if(this.heap.length === 0) return null;
        if(this.heap.length === 1) return this.heap.pop();

        let max = this.heap[0];
        this.heap[0] = this.heap.pop();
        this.heapifyDown();

        return max;
    };
    print(){
       console.log(this.heap);
       
    }
};

const heap = new MaxHeap();
heap.insert(10);
heap.insert(30); 
heap.insert(20);
heap.insert(5);
heap.insert(40);

heap.print();
// console.log(heap.remove());
// heap.print()
