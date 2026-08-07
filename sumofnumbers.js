console.log("sumofnumbers")

array = [1, 2, 3, 4, 5, 6, 7, 8, 9];


target = 11;

let i = 0;
let j = array.length - 1;
function sumofnumbers(array) {
    while (i < j) {
        let sum = array[i] + array[j];

        if (sum == target) {
            return [i + 1, j + 1]
        }
        else if (sum < target) {
            i++
        }
        else {
            j--

        }
    }
}

sumofnumbers(array)
console.log(sumofnumbers(array))