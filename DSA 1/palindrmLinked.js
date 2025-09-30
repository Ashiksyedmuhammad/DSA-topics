class Node {
    constructor(value) {
        this.value = value;
        this.next = null;
    }
}

class LinkedList {
    constructor() {
        this.head = null;
        this.size = 0;
    }

    isEmpty() {
        return this.size === 0;
    }

    getSize() {
        return this.size;
    }

    append(value) {
        const node = new Node(value);
        if (this.isEmpty()) {
            this.head = node;
        } else {
            let curr = this.head;
            while (curr.next) {
                curr = curr.next;
            }
            curr.next = node;
        }
        this.size++;
    }

    print() {
        if (this.isEmpty()) {
            console.log('It is empty, buddy');
        } else {
            let curr = this.head;
            let val = [];
            while (curr) {
                val.push(curr.value);
                curr = curr.next;
            }
            console.log(val.join('->'));
        }
    }

    isPalindrome() {
        if (this.isEmpty()) {
            return true; 
        }

        
        let curr = this.head;
        const values = [];
        while (curr) {
            values.push(curr.value);
            curr = curr.next;
        }

        
        let left = 0;
        let right = values.length - 1;
        while (left < right) {
            if (values[left] !== values[right]) {
                return false;
            }
            left++;
            right--;
        }
        return true;
    }
}

const list = new LinkedList();
list.append(10);
list.append(20);
list.append(30);
list.append(20);
list.append(10);
list.print();
console.log(list.isPalindrome()); 

const list2 = new LinkedList();
list2.append(10);
list2.append(20);
list2.append(30);
list2.print();
console.log(list2.isPalindrome()); 
