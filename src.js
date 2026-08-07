// let arr = [7, 11, 2, 15];
// let target = 9;

// function sumOfArray(arr, target) {
//   for (let i = 0; i < arr.length; i++) {
//     for (let j = i + 1; j < arr.length; j++) {
//       if (arr[i] + arr[j] === target) {
//         return [i, j];
//       }
//     }
//   }
//   return [-1, -1];
// }

// console.log(sumOfArray(arr, target));

// let arr = [1,2,3,4,5];
// let arr = [1,2,5,78,96,3,4,5];

// function reverseArray(arr) {
//   let left = 0;
//   let right = arr.length - 1;
//   while (left < right) {
//     [arr[left], arr[right]] = [arr[right], arr[left]];
//     left++;
//     right--;
//   }
//   return arr;
// }
// reverseArray(arr);
// console.log(arr);

nums = [-4,-1,0,3,10]

function sortedSquares(nums) {
//   let result = [];
//   for (let i = 0; i < nums.length; i++) {
//     result.push(nums[i] * nums[i]);
//   }
//   return result.sort((a, b) => a - b);
// }
// sortedSquares(nums);
// console.log(sortedSquares(nums));

let left = 0;
let right = nums.length - 1;
let result = [];

while (left <= right) {
nums[left]  = nums[left] * nums[left] 
result.push(nums[left]);

}

return result
}

sortedSquares(nums);
console.log(sortedSquares(nums));