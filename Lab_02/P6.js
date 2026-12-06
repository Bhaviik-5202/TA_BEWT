function displayNumbers(...numbers) {
  console.log("Received Numbers:");
  for (let num of numbers) {
    console.log(num);
  }
}

displayNumbers(10, 20, 30, 40, 50);




function display(first, ...remaining) {

  console.log("First:", first);

  console.log("Remaining:", remaining);
}

display(10, 20, 30, 40);