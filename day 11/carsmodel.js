// 1. Constructor Function for Car
function Car(make, model, year) {
  this.make = make;     // brand of the car
  this.model = model;   // model name
  this.year = year;     // year of manufacture
}

const myCar = new Car("Toyota", "Corolla", 2020);
console.log(myCar); // shows all properties

console.log("===========================================================")
// 2. Class Book with Method
class Book {
  constructor(title, author) {
    this.title = title;     // book title
    this.author = author;   // book author
  }

  printDetails() {
    console.log(`${this.title} by ${this.author}`);
  }
}

const myBook = new Book("Hard times", "Charles Dickens");
myBook.printDetails(); // prints book info

console.log("===========================================================")
// 3. Employee and Manager Inheritance
class Employee {
  constructor(name, department) {
    this.name = name;           // employee name
    this.department = department; // department name
  }
}

class Manager extends Employee {
  approveLeave() {
    console.log(`Leave approved by Manager ${this.name}`);
  }
}

const mgr = new Manager("Mariem", "HR");
console.log(mgr.name);         // inherited from Employee
console.log(mgr.department);   // inherited from Employee
mgr.approveLeave();            // Manager method

console.log("===========================================================")
// 4. Static Property Count
class User {
  static count = 0; // shared across all instances

  constructor() {
    User.count++;   // increase count when new user is made
  }
}

new User();
new User();
new User();
console.log(User.count); // shows 3

console.log("===========================================================")
// 5. Getter and Setter for fullName
class Person {
  constructor(firstName, lastName) {
    this.firstName = firstName; // first name
    this.lastName = lastName;   // last name
  }

  get fullName() {
    return `${this.firstName} ${this.lastName}`;
  }

  set fullName(name) {
    const parts = name.split(" ");
    this.firstName = parts[0];
    this.lastName = parts[1];
  }
}

const p = new Person("Mariem", "Salem");
console.log(p.fullName);  

p.fullName = "Sara salah";  
console.log(p.firstName); 
console.log(p.lastName);  

console.log("===========================================================")