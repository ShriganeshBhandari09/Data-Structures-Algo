// ==========================================
// Question 1: Print numbers from array length down to 1.
// ==========================================
// let arr=[1,2,3,4,5,6,7,8,9,10];

// for(let i =arr.length ; i>0; i--){
//     console.log(i)
// }

// ==========================================
// Question 2: Print only the string elements in an array.
// ==========================================
// let arr = [1, "a", 2, "b", 3, "c", 4, "d", 5, "e"];

// for (let i = 0; i < arr.length; i++) {
//   const element = arr[i];

//   if (typeof element == "string") {
//     console.log(element);
//   }
// }

// ==========================================
// Question 3: Print array elements located at odd indices.
// ==========================================
// for (let i = 0; i < arr.length; i++) {
//   if (i % 2 != 0) {
//     console.log(arr[i]);
//   }
// }

// ==========================================
// Question 4: Find the length of an array manually (without using .length for final output).
// ==========================================
// let arr = [1,2,3,4,5];

// let i = 0;

// for (let index = 0; index < arr.length; index++) {
//     i = index+1
// }

// console.log("Array of Length", i)

// ==========================================
// Question 5: Check if a specific element 'k' exists in the array (Linear Search).
// ==========================================
// let arr = ["a", "b", "c", "d", "e"];
// let k = "c";
// let answer = false

// for (let i = 0; i < arr.length; i++) {
//   const element = arr[i];
//   if (element === k) {
//     answer = true
//   }
// }

// console.log(answer)

// console.log(arr.includes(k));

// NOTE: Fixed bug where 'arr[i]' was referenced instead of the parameter 'array[i]'.
// function findElement(array, el) {
//   for (let i = 0; i < array.length; i++) {
//     const element = array[i];
//     if (element === el) {
//       return true;
//     }
//   }

//   return false;
// }

// console.log(findElement(arr, k ))

// ==========================================
// Question 6: Count the number of negative numbers in an array.
// ==========================================
// let arr = [1, 2, -1, -5, 3, -8, 9];
// // output : 3
// let count = 0;

// for (let i = 0; i < arr.length; i++) {
//   if (arr[i] < 0) {
//     count++;
//   }
// }

// console.log(count);

// NOTE: Fixed bugs where it referenced global 'arr' instead of 'array',
// and returned prematurely on the first negative number.
// function returnCount(array) {
//   let negativeCount = 0;
//   for (let i = 0; i < array.length; i++) {
//     if (array[i] < 0) {
//       negativeCount++;
//     }
//   }
//   return negativeCount;
// }

// console.log(returnCount(arr))

// let arr = [1, 2, 3, 4, 5, 10, 12, 15, 0, 6];

// let largestNum = null;
// for (let i = 0; i < arr.length; i++) {
//   for (let j = 0; j < arr.length; j++) {
//     if (arr[j] > arr[i]) {
//       largestNum = arr[j];
//     }
//   }
// }

// console.log(largestNum)

// let arr = [10,20,30,40,50]

// for (let i = 0; i < arr.length; i++) {
//     const element = arr[i];
//     console.log(element)
// }

// let arr = [5, 10, 15, 20, 25];
// var sumValue = 0;

// for (let i = 0; i < arr.length; i++) {
//   sumValue = sumValue + arr[i]
// }

// console.log(sumValue);

// let array =  [5, 10, 15, 20, 25];

// for (let i = 0; i < array.length; i++) {
//     const element = array[i];
//     console.log("Element:",element, "Index:", i)
// }

// let array = [10, 20, 30, 40, 50]

// for (let i = array.length - 1; i >= 0; i--) {
//     const element = array[i];
//     console.log(element)
// }

// let array = [12, 18, 24, 30, 36]

// for (let i = 0; i < array.length; i++) {
//     const element = array[i];
//     if(i == 0){
//         console.log(element)
//     }
// }

// let array = [7, 14, 21, 28, 35];

// for (let i = 0; i < array.length; i++) {
//   if (i == 0) {
//     console.log(array[i]);
//   }
//   if (i == array.length - 1) {
//     console.log(array[i]);
//   }
// }

// let array = [10, 20, 30, 40, 50]

// for (let i = 0; i < array.length - 1; i++) {
//     const element = array[i];
//     console.log(element)
// }

// let array = [5, 10, 15, 20, 25, 30]

// for (let i = 0; i < array.length; i++) {
//     const element = array[i];
//     if(i % 2 == 0){
//         console.log(element)
//     }
// }

// let array = [5, 10, 15, 20, 25, 30]

// for (let i = 0; i < array.length; i++) {
//     const element = array[i];
//     if(i % 2 != 0 ){
//         console.log(element)
//     }
// }

// Given the array [2, 3, 4, 5], find the product of all elements.

// let array = [2, 3, 4, 5]
// let productValue = 1
// for (let i = 0; i < array.length; i++) {
//     const element = array[i];
//     productValue = productValue * element
// }

// console.log("productValue", productValue )

// Given the array [2, 4, 6, 8, 10], find the average of all elements.

// let array =  [2, 4, 6, 8, 10]
// let averageValue = 0
// for (let i = 0; i < array.length; i++) {
//     const element = array[i];
//     averageValue = (averageValue + element) / array.length
// }

// console.log(averageValue)

//Given the array [1, 2, 3, 4, 5, 6], find the sum of only even numbers.

// let array = [1,2,3, 4,5,6]

// let sumValue = 0

// for (let i = 0; i < array.length; i++) {
//     const element = array[i];
//     if(element % 2 == 0){
//     sumValue = sumValue + element

//     }
// }

// console.log(sumValue)

// Given the array [1, 2, 3, 4, 5, 6], find the sum of only odd numbers.

// let array = [1, 2, 3, 4, 5, 6];
// let sumValue = 0;
// for (let i = 0; i < array.length; i++) {
//   const element = array[i];
//   if (element % 2 != 0) {
//     console.log(element);
//     sumValue = sumValue + element;
//   }
// }

// console.log(sumValue);

// Given the array [2, 4, 6, 8, 10], find the average of even numbers.

// let arr = [2,4,6,8,10]
// let sumValue = 0;

// for (let i = 0; i < arr.length; i++) {
//     const element = arr[i];
//     if(element % 2 == 0){
//         sumValue = (sumValue + element) / 2
//     }
// }
// console.log(sumValue)

// Given the array [1, 3, 5, 7, 9], find the average of odd numbers.
// let array = [1,3,5,7,9]

// let averageValue = 0

// for (let i = 0; i < array.length; i++) {
//     const element = array[i];
//     if(element % 2 != 0 ){
//         averageValue = (averageValue + element )/2
//     }
// }
// console.log(averageValue)

// Given the array [10, 20, 30, 40, 50, 60], find the sum of the first half.

// let array = [10, 20, 30, 40, 50, 60]
// let sumValue = 0
// for (let i = 0; i < array.length / 2; i++) {
//     const element = array[i];
//     sumValue = sumValue + element
// }
// console.log(sumValue)

// Given the array [10, 20, 30, 40, 50, 60], find the sum of the second half.

// let array = [10, 20, 30, 40, 50, 60]
// let sumValue = 0
// for (let i = array.length - 1; i >= (array.length / 2); i--) {
//     const element = array[i];
//     sumValue = sumValue + element
// }
// console.log(sumValue)

// Given the array [1, 2, 3, 4, 5, 6], find the difference between the sum of even and odd numbers.

// let arr = [1, 2, 3, 4, 5, 6];
// let evenSum = 0;
// let oddSum = 0;
// for (let i = 0; i < arr.length; i++) {
//   const element = arr[i];
//   if (element % 2 == 0) {
//     evenSum = evenSum + element;
//   } else {
//     oddSum = oddSum + element;
//   }
// }

// console.log(evenSum - oddSum);


// Given the array [1, 2, 3, 4, 5, 6], print only the even numbers.
// let array = [1,2,3,4,5,6]
// for (let i = 0; i < array.length; i++) {
//     const element = array[i];
//     if( element % 2 == 0){
//         console.log(element)
//     }
// }

// Given the array [1, 2, 3, 4, 5, 6], print only the odd numbers.

// let array = [1,2,3,4,5,6]
// for (let i = 0; i < array.length; i++) {
//     const element = array[i];
//     if( element % 2 != 0){
//         console.log(element)
//     }
// }
// Given the array [12, 25, 8, 40, 30], print all elements greater than 20.
// let array = [12, 25, 8, 40, 30]
// for (let i = 0; i < array.length; i++) {
//     const element = array[i];
//     if( element > 20){
//         console.log(element)
//     }
// }
// Given the array [12, 25, 8, 40, 30], print all elements less than 20.
// let array = [12, 25, 8, 40, 30]
// for (let i = 0; i < array.length; i++) {
//     const element = array[i];
//     if( element < 20){
//         console.log(element)
//     }
// }
// Given the array [2, 5, 8, 10, 15, 20], print all elements divisible by 2.
// let array = [2, 5, 8, 10, 15, 20]
// for (let i = 0; i < array.length; i++) {
//     const element = array[i];
//     if( element % 2 == 0){
//         console.log(element)
//     }
// }
// Given the array [3, 6, 8, 9, 12, 15], print all elements divisible by 3.
// let array = [3, 6, 8, 9, 12, 15]
// for (let i = 0; i < array.length; i++) {
//     const element = array[i];
//     if( element % 3 == 0){
//         console.log(element)
//     }
// }
// Given the array [5, 10, 12, 15, 18, 20], print all elements divisible by 5.
// let array = [5, 10, 12, 15, 18, 20]
// for (let i = 0; i < array.length; i++) {
//     const element = array[i];
//     if( element % 5 == 0){
//         console.log(element)
//     }
// }
// Given the array [5, 15, 25, 35, 45], print elements greater than the average.
// let array = [5, 15, 25, 35, 45]
// let average = 0
// for (let i = 0; i < array.length; i++) {
//     const element = array[i];
//     average =  (average + element) / array.length
// }

// for (let j = 0; j < array.length; j++) {
//     const element = array[j];
//     if(element > average){
//         console.log(element)
//     }
// }
// Given the array [2, 4, 6, 8], print every element multiplied by 5.
// let arr= [2,4,6,8]

// for(let i = 0; i < arr.length; i++){
//     const element = arr[i]
//     console.log(element * 5)
// }
// Given the array [10, 20, 30, 40], divide every element by 2 and print the result.
// let arr= [10, 20, 30, 40]

// for(let i = 0; i < arr.length; i++){
//     const element = arr[i]
//     console.log(element / 2)
// }


// Given the array [8, 11, 14, 17, 20], count how many even numbers are present.
// let arr = [8, 11, 14, 17, 20]
// let count = 0
// for(let i = 0; i < arr.length; i++){
//     const element = arr[i]
//     if(element % 2 == 0){
//         count = count + 1
//     }
// }

// console.log(count)


// Given the array [3, 5, 7, 8, 10, 13], count how many odd numbers are present.
// let arr = [3, 5, 7, 8, 10, 13]
// let count = 0
// for(let i = 0; i < arr.length; i++){
//     const element = arr[i]
//     if(element % 2 != 0){
//         count = count + 1
//     }
// }

// console.log(count)


// Given the array [-5, 0, 8, -2, 10, 0], count the positive numbers.

// let arr = [-5, 0, 8, -2, 10, 0]
// let count = 0
// for(let i = 0; i < arr.length; i++){
//     const element = arr[i]
//     if(element > 0){
//         count = count + 1
//     }
// }

// console.log(count)


// Given the array [-5, 0, 8, -2, 10, 0], count the negative numbers.
// let arr = [-5, 0, 8, -2, 10, 0]
// let count = 0
// for(let i = 0; i < arr.length; i++){
//     const element = arr[i]
//     if(element < 0){
//         count = count + 1
//     }
// }

// console.log(count)


// Given the array [-5, 0, 8, -2, 10, 0], count the zero values.
// let arr = [-5, 0, 8, -2, 10, 0]
// let count = 0
// for(let i = 0; i < arr.length; i++){
//     const element = arr[i]
//     if(element == 0){
//         count = count + 1
//     }
// }

// console.log(count)


// Given the array [10, 25, 30, 45, 50], count numbers greater than 25.

// let arr = [10, 25, 30, 45, 50]
// let count = 0
// for(let i = 0; i < arr.length; i++){
//     const element = arr[i]
//     if(element > 25){
//         count = count + 1
//     }
// }

// console.log(count)


// Given the array [5, 8, 12, 18, 25], count numbers less than 15.
// let arr = [5, 8, 12, 18, 25]
// let count = 0
// for(let i = 0; i < arr.length; i++){
//     const element = arr[i]
//     if(element < 15){
//         count = count + 1
//     }
// }

// console.log(count)


// Given the array [12, 15, 18, 21, 24], count numbers divisible by 3.

// let arr = [12, 15, 18, 21, 24]
// let count = 0
// for(let i = 0; i < arr.length; i++){
//     const element = arr[i]
//     if(element % 3 == 0){
//         count = count + 1
//     }
// }

// console.log(count)


// Given the array [5, 10, 15, 20, 25], count numbers divisible by 5.

// let arr = [5, 10, 15, 20, 25]
// let count = 0
// for(let i = 0; i < arr.length; i++){
//     const element = arr[i]
//     if(element % 5 == 0){
//         count = count + 1
//     }
// }

// console.log(count)


// Given the array [2, 4, 2, 6, 2, 8], count how many times the number 2 appears.


// let arr = [2, 4, 2, 6, 2, 8]
// let count = 0
// for(let i = 0; i < arr.length; i++){
//     const element = arr[i]
//     if(element == 2){
//         count = count + 1
//     }
// }

// console.log(count)




