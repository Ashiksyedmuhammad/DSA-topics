class HashTable{
    constructor(size){
        this.table = new Array(size);
        this.size  = size
    };
    hash(key){
        let total = 0;
        for(let i=0;i<key.length;i++){
            total += key.charCodeAt(i)
        };
        return total % this.size 
    };
set(key, value){
  const index = this.hash(key);
  this.table[index] = value
  };
  get(key){
      const index = this.hash(key)
      return this.table[index]
  }
  remove(key){
      const index = this.hash(key)
      this.table[index] = undefined
  };
  print(){
      for(let i=0;i<this.table.length;i++){
          if(this.table[i]){
              console.log(i, this.table[i])
          }
      }
   }
};

// function frequency(str){
//     let hash = new HashTable(26);
//     for(let char of str){
//         let count = hash.get(char) || 0;
//         hash.set(char, count+1)
//     };
//     hash.print();
// };

// frequency('hello this is java script');

function frequency(str) {
    let hash = {};  // JavaScript object works as a hash table

    for (let char of str) {
        hash[char] = (hash[char] || 0) + 1;
    }

    for (let key in hash) {
        console.log(`${key}: ${hash[key]}`);
    }
}

frequency("hello this is java script");
