// function fibonacci(n){
//     let fib = [0,1];
//     if(n==0)return 0;
//     if(n==1)return 1;

//     for(let i=2;i<n;i++){
//         fib[i] = fib[i-1] + fib[i-2]
//     }
//     return fib
// }
// console.log(fibonacci(5));

function recursiveFib(n){
    if(n<2) return n
    return recursiveFib(n-1) + recursiveFib (n-2)
}
console.log(recursiveFib(6));

// TC <===> O(2n)