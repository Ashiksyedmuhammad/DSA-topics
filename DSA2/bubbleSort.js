// function bubbleSort(arr) {
//     let n = arr.length;
//     let swapped;

//     for (let i = 0; i < n - 1; i++) {
//         swapped = false;

//         
//         for (let j = 0; j < n - i - 1; j++) {
//             if (arr[j] > arr[j + 1]) {
//                 let temp = arr[j];
//                 arr[j] = arr[j + 1];
//                 arr[j + 1] = temp;

//                 swapped = true; 
//             }
//         }

//         if (!swapped) break;
//     }
// }

// const arr = [8, 20, -4, -2, 6];
// bubbleSort(arr);
// console.log(arr); // Output: [-4, -2, 6, 8, 20]


// using do while loop ....

function bubbleSort(arr) {
    let swapped;  

    do {
        swapped = false;

        for (let i = 0; i < arr.length - 1; i++) {
            if (arr[i] > arr[i + 1]) {
                let temp = arr[i];
                arr[i] = arr[i + 1];
                arr[i + 1] = temp;

                swapped = true; 
            }
        }

    } while (swapped); 
}

const arr = [8, 20, -4, -2, 6];
bubbleSort(arr);
console.log(arr); // Output: [-4, -2, 6, 8, 20]


// if already sorted then Tc ====>>> O(n) else O(n2)