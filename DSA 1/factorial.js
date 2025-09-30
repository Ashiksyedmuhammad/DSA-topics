// function recursiveFib(n){
//     if(n ===0) return 1;
//     return n* recursiveFib(n-1)
// }
// console.log(recursiveFib(5));

// T = Big-O = O(n)


function factorial(n){
    let result = 1;
    for(let i=2;i<=n;i++){
        result = result*i
    }
    return result
}
console.log(factorial(5));
