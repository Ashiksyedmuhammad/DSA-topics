// movew zero to the end 


const arr = [0,2,0,3,5,8];
let temp;
let n = arr.length-1;

for(let i=0;i<n;i++){
    // if(arr[i] ==0){
        temp = arr[n];
        arr[n]= arr[i];
        arr[i] = temp;
        n--
    }
   
// }
console.log(arr)