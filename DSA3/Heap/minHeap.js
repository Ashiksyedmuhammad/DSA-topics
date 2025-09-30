class MinHeap{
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
        while(index > 0){
            let parentIndex = Math.floor((index)/ 2);
            if(this.heap[parentIndex] > this.heap[index]){
                this.swap(parentIndex, index);
                index = parentIndex
            }else{
                break;
            }
        }
    };

    heapidfyDown(){
        let index = 0;
        while(true){
            let leftChild = 2*index + 1;
            let rightChild = 2*index + 1;
            let smallest = index

            if(leftChild < this.heap.length && this.heap[leftChild] < this.heap[smallest]){
                smallest = leftChild
            };
            if(rightChild < this.heap.length && this.heap[rightChild] < this.heap[smallest]){
                smallest = rightChild
            };
            if(smallest !== index){
                this.swap(index, smallest);
                index = smallest
            }else{
                break
            }
        }
    };
    remove(){
        if(this.heap.length === 0) return null;
        if(this.heap.length === 1) return this.heap.pop();

        let min = this.heap[0];
        this.heap[0] = this.heap.pop();
        this.heapidfyDown();
        return min
    };
    print(){
        console.log(this.heap);
        
    }
};

const heap = new MinHeap();
heap.insert(10);
heap.insert(5);
heap.insert(20);
heap.insert(3);
heap.insert(8);
heap.insert(7);
heap.print();

console.log(heap.remove());
heap.print()
