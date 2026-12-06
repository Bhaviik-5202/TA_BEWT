let numbers = [10, 20, 30, 40, 50];

console.log("Using forEach:");
numbers.forEach(function (num) {
  console.log(num);
});


let doubled = numbers.map(function (num) {
  return num * 2;
});

console.log("Using map:", doubled);
