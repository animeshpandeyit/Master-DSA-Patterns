console.log("sortarraywithnegativenumbers")


arr = [-4, -3, -2, -1, 0, 1, 2, 3, 4];


let negative = [];
let positive = [];
let result = [];

function sortedSquares(nums) {

    for (let i = 0; i < arr.length; i++) {


        if (arr[i] < 0) {
            negative.push(arr[i] * arr[i])
        } else {
            positive.push(arr[i] * arr[i])
        }
    }
    negative.reverse()

    let i = 0;
    let j = 0;

    while (i < negative.length && j < positive.length) {

        if (negative[i] <= positive[j]) {

            result.push(negative[i]);
            i++;
        }
        else {
            result.push(positive[j]);
            j++;
        }
    }

    while (i < negative.length) {
        result.push(negative[i]);
        i++;
    }
    while (j < positive.length) {
        result.push(positive[j]);
        j++;
    }
    return result
}
// sortedSquares(arr)
console.log("sortedSquares", sortedSquares(arr));