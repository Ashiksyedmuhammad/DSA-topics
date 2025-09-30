function countZeros(grid) {
    let count = 0;
    for (let row of grid) {
        for (let cell of row) {
            if (cell === 0) count++;
        }
    }
    return count;
}

const zeroGrid = [
    [0, 1, 0, 1],
    [1, 0, 1, 0],
    [0, 1, 0, 1],
    [1, 0, 1, 0]
];

console.log(countZeros(zeroGrid));