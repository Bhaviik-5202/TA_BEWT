function welcome(name = "Guest") {
  console.log("Welcome To" + name);
}
welcome("Bhavik");
welcome();



function student(name = "Guest", age = 18) {

  console.log(`Name: ${name}, Age: ${age}`);
}

student();
student("Bhavik");
student("Manav", 20);