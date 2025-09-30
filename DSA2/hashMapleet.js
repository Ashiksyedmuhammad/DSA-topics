// function twoSum(nums, target){
//     let map = new Map();
    
//     for(let i=0;i<nums.length ; i++){
//         let res = target-nums[i];
//         if(map.has(res)){
//             return [map.get(res),i]
//         };
//         map.set(nums[i],i)
//     }
// }


//   const nums = [2, 7, 11, 15];
//   const target = 20;
//   console.log(twoSum(nums, target)); // Output: [0, 1]
  

//  HASH TABLE ...


// if(s.length <=1){
//     return false
// };
// let stack = [];
// let bracket = {
//     ")":"(",
//     "}":"{",
//     "]":"{"
// };
// for(let i of s){
//     if(i== "(" || i== "["|| i == "{"){
//         stack.push(i)
//     }else if(i==")" || i== "}" || i== "]"){
//         if(stack.pop() !== bracket[i]){
//             return false
//         } 
//     }
// };
// return stack.length === 0