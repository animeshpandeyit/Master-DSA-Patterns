console.log("Hello World");

arr = [1, 1, 1, 2, 2, 3, 4, 5, 5, 6, 7, 8, 9, 9]

function removeDuplicates(arr) {

    let officer = 0;
    let chiefminister = 1;

    let uniqueElements = 1;

    while (chiefminister < arr.length) {

        if (arr[officer] === arr[chiefminister]) {

            chiefminister++;

        } else {

            officer++;
            arr[officer] = arr[chiefminister];

            uniqueElements++;
            chiefminister++;
        }
    }

    return arr.slice(0, uniqueElements);
}

console.log(removeDuplicates(arr))


