const obj = 'Rahul Ranjan'
const map = {}

for(let char of obj){
    map[char] = (map[char] || 0)+1
};
console.log(map)