// console.log("mergetwoarraysorted")

// Array1 = [1, 3, 5]
// Array2 = [2, 4, 6]

// console.log(Array1.length, Array2.length)

// let i = 0;
// let j = 0;

// let resArray = [i + j];

// let resArrayIndexid = 0;

// function mergetwoarraysorted(Array1, Array2) {
//     while (i < Array1.length - 1 && j < Array2.length - 1) {

//         if (Array1[i] <= Array2[j]) {
//             i++
//             resArray[resArrayIndexid] = Array1[i];
//         }
//         else {

//             resArray[resArrayIndexid] = Array2[j];
//             j--
//         }



//     }

// }

// mergetwoarraysorted(Array1, Array2);
// console.log(mergetwoarraysorted(Array1, Array2))


function mergeTwoSortedArrays(arr1, arr2) {

    let i = 0;
    let j = 0;

    let result = [];

    while (i < arr1.length && j < arr2.length) {

        if (arr1[i] <= arr2[j]) {

            result.push(arr1[i]);
            i++;

        } else {

            result.push(arr2[j]);
            j++;
        }
    }

    // Copy remaining elements of arr1
    while (i < arr1.length) {

        result.push(arr1[i]);
        i++;
    }

    // Copy remaining elements of arr2
    while (j < arr2 .length) {

        result.push(arr2[j]);
        j++;
    }

    return result;
}

let arr1 = [1,3,5];
let arr2 = [2,4,6];

console.log(mergeTwoSortedArrays(arr1, arr2));