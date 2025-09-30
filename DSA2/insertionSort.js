function insertionSort(arr) { 
    for (let i = 1; i < arr.length; i++) {
        let currentval = arr[i];
        let j = i - 1;

        while (j >= 0 && arr[j] > currentval) {
            arr[j + 1] = arr[j];
            j--;
        }

        arr[j + 1] = currentval;
    }
    return arr;
}

console.log(insertionSort([34, 1, 67, 3, 5, 7])); 


// function insert(arr) {
//     for (let i = 0; i < arr.length; i++) {
//         let curr = arr[i];
//         for (let j = i - 1; j >= 0 && arr[j] > curr; j--) {
//             arr[j + 1] = arr[j];
//             arr[j] = curr;
//         }
//     }
//     return arr;
// }

// console.log(insert([8, 52, 2, 3, 6, 9, 4, 96]));
