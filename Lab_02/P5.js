let arr1 = [10, 20, 30];
let arr2 = [...arr1];
let arr3 = [...arr1, 40, 50, 60];

console.log("Original:", arr1);
console.log("Copied:", arr2);
console.log("Combined:", arr3);


// Spread Operator with Objects
let student = {
    name: "Bhavik",
    age: 20
};

let newStudent = {
    ...student,
    branch: "Computer Engineering"
};

console.log(newStudent);