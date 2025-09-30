// let v = 'aeiou';
// function replace(str,index){
//     if(index=== str.length){
//         return str
//     }
//     if(v.includes(str[index])){
//         str = str.replace(str[index],"*")
//     }
//     index++;
//     return replace(str, index);
// }
// console.log(replace("hello world",0))

let arr=["a",'a','a','b']
let map={}
for(char of arr){
    map[char]=(map[char] | 0) + 1;
}
console.log(map)