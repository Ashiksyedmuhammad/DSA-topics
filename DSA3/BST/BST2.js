class Node{
    constructor(value){
        this.value = value;
        this.left = null ;
        this.right = null
    }
};

class binarySearchTree{
    constructor(){
        this.root = null
    };
    isEmpty(){
        return this.root === null;
    };  
    insert(value){
        const node = new Node(value);
        if(this.isEmpty()){
            this.root  = node
        }else{
            this.insertNode(this.root, node)
        }
    };
    insertNode(root, node){
        if(node.value < root.value){
            if(root.left === null){
                root.left = node
            }else{
                this.insertNode(root.left, node)
            }
        }else{
            if(root.right === null){
                root.right = node
            }else{
                this.insert(root.right, node)
            }
        }
    }
    search(root, value){
        if(!root){
            return false
        }else{
            if(root.value === value){
                return true
            }else if(value < root.value){
                return this.search(root.left,value)
            }else{
                return this.search(root.right, value)
            }
        }
    }
    preOrder(root){
        if(root){
            console.log(root.value);
            this.preOrder(root.left);
            this.preOrder(root.right)
        }
    }
    inOrder(root){
        if(root){
            this.inOrder(root.left);
            console.log(root.value);
            this.inOrder(root.right)
        }
    }
    postOrder(root){
        if(root){
            this.postOrder(root.left);
            this.postOrder(root.right);
            console.log(root.value);
            
        }
    }
    levelOrder(){
        let que = [];
        que.push(this.root)
        while(que.length){
            let curr = que.shift();
            console.log(curr.value);
            if(curr.left){
                que.push(curr.left)
            }
            if(curr.right){
                que.push(curr.right)
            }
        }
    }
    min(root){
        if(!root.left){
            return root.value
        }else{
            return this.min(root.left)
        }
    };
    max(root){
        if(!root.right){
            return root.value
        }else{
            return this.max(root.right)
        }
    }
    delete(value){
        this.root=this.deleteNode(this.root,value)
    }

    deleteNode(root,value){
        if(root==null){
            return root
        }
        if(value <root.value){
            root.left=this.deleteNode(root.left,value)
        }else if(value>root.value){
            root.right=this.deleteNode(root.right,value)
        }else{
            if(!root.left && !root.right){
                return null
            }
            if(!root.left){
                return root.right;
            }else if(!root.right){
                return root.left;
            }
            root.value=this.min(root.right);
            root.right=this.deleteNode(root.right,root.value);
        }
        return root
    }
};


const bst = new binarySearchTree();

bst.insert(10);
bst.insert(5);
bst.insert(15);
bst.insert(3);
bst.insert(7);
console.log(bst.search(bst.root, 10));
console.log(bst.search(bst.root, 5));
console.log(bst.search(bst.root, 15));
console.log(bst.search(bst.root, 20));
bst.preOrder(bst.root)
console.log('inroder starting from here');

bst.inOrder(bst.root)

console.log('post order starting from here...');
bst.postOrder(bst.root);
console.log('level order starting from here...');
bst.levelOrder();
console.log('min number is...');
console.log(bst.min(bst.root));
console.log('maximum number is ...');

console.log(bst.max(bst.root));
bst.delete(3);
console.log('values after deleting the item...');

bst.levelOrder()
