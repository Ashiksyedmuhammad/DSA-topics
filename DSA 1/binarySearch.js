// function binarySearch(arr,target){
//     let leftIndex = 0;
//     let rightIndex = arr.length-1
    
//     while(leftIndex <= rightIndex){
//         let middleIndex = Math.floor((leftIndex+rightIndex)/2);
//         if(target === arr[middleIndex]){
//             return middleIndex
//         }if(target < arr[middleIndex]){
//             rightIndex = middleIndex-1
//         }else{
//             leftIndex = middleIndex +1
//         }
//     }

//     return -1
// }
// console.log(binarySearch([-5,2,3,4,5],5));


// Big-O = O(logn)



// Recursive Binary;;;

function recursiveBinary(arr,target, left=0,right= arr.length-1){
    if(left > right) return -1;

    const mid = Math.floor((left + right)/2);
    if(target === arr[mid]){
        return mid
    }
    if(target < arr[mid]){
        return recursiveBinary(arr,target,left,mid-1)
    }
    return recursiveBinary(arr,target,mid+1,right)
}
console.log(recursiveBinary([-5,2,3,4,6],3));
