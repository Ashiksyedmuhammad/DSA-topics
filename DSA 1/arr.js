// let arr = [1, 2, 3, 4, 5, [6, 7, 8], 9, 10, 11, 12, 13, [4, 5, 6, 7, 8, [6, 4, 3, 5]]];

// function flattenInPlace(array) {
//     for (let i = 0; i < array.length; i++) {
//         if (Array.isArray(array[i])) {
//             array.splice(i, 1, ...array[i]);
//             i--; 
//         }
//     }
// }

// flattenInPlace(arr);
// console.log(arr);

// let arr = [1, 2, 3, 4, 5, [6, 7, 8], 9, 10, 11, 12, 13, [4, 5, 6, 7, 8, [6, 4, 3, 5]]];

// let ans = [];

// function flatteredArray(arr){
//     for(let i=0;i<arr.length;i++){
//         if(Array.isArray(arr[i])){
//             flatteredArray(arr[i])
//         }else{
//             ans.push(arr[i])
//         }
//     }
//     return ans
// }
// console.log(flatteredArray(arr))


// remove duplicates ... 

// let arr = [1, 1, 2, 2, 3, 4, 5, 6, 7, 9, 7];

// function remove(arr){
//     let unique = [];
//     let s = {};

//     for(let num of arr){
//         if(!s[num]){
//             unique.push(num);
//             s[num] = true;
//         }
//     }
//     return unique
// }

// console.log(remove(arr))


// move zero to the end //

// let arr = [0,1,0,3,12];

// let n=arr.length-1
// for(let i=0;i<n;i++){
//     if(arr[i]==0){
//         let temp=arr[n];
//         arr[n]=arr[i];
//         arr[i]=temp;
//         n--
//     }
// }

// console.log(arr)

let arr = [1,0,2,3,0,5,8,0];


let n = arr.length-1;
let temp  = 0;

for(let i=0;i<n;i++){
    if(arr[i] !== 0){
        [arr[temp], arr[i]] = [arr[i], arr[temp]]
        temp++
    }
};
console.log(arr)