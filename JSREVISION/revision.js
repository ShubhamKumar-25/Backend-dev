
// Write a program to filter the users whose age is greater than 27 and store them in a new array.
const user = [
    { name: "Rohan Gupta", age: 22, city: "Mumbai" },
    { name: "Virat Kohli", age: 37, city: "Bangalore" },
    { name: "Rohit Sharma", age: 30, city: "Delhi" },
    { name: "Rishabh Pant", age: 25, city: "Chennai" },
    { name: "Hardik Pandya", age: 28, city: "Kolkata" },
    { name: "Jasprit Bumrah", age: 29, city: "Hyderabad" },
    { name: "Shikhar Dhawan", age: 35, city: "Pune" },
    { name: "KL Rahul", age: 26, city: "Jaipur" },
    { name: "Ravindra Jadeja", age: 32, city: "Ahmedabad" },
    { namw: "Yuzvendra Chahal", age: 24, city: "Lucknow" }
]
let result = [];
for (let i = 0; i < user.length; i++) {
    if (user[i].age > 27) {
        result.push(user[i]);

    }
}
console.log(result);

// Scope chain
const a = 10;
function outer() {
    const b = 20;
    function inner() {
        const c = 30;
        console.log(c);
        console.log(b);
        console.log(a);
    }
    inner();
}
outer();

// this in JavaScript
const person = {
    name: "Rohan Gupta",
    age: 22,
    city: "Mumbai",
    greet: function () {
        console.log(`Hello, my name is ${this.name} and I am ${this.age} years old.`);
    }
}
person.greet();

// Closure
function createCounter() {
    let count = 0;
    return function () {
        count++;
        return count;
    };
}

const counter = createCounter();
console.log(counter());
console.log(counter());


//promise

const messagePromise = new Promise((resolve, reject) => {
    const success = true;

    if (success) {
        resolve("Promise fulfilled successfully.");
    } else {
        reject(new Error("Promise rejected."));
    }
});
messagePromise
    .then((message) => console.log(message))
    .catch((error) => console.error(error.message));


    // 
    function step1(callback) {
    setTimeout(() => {
        console.log("Step 1: Paani ubla");
        callback();
    }, 1000);
}

function step2(callback) {
    setTimeout(() => {
        console.log("Step 2: Chai patti dali");
        callback();
    }, 1000);
}

// Intervewer ko dikhao ki ye kitna andar khinchta ja raha hai (Callback Hell)
step1(() => {
    step2(() => {
        console.log("Step 3: Chai tayar!");
    });
});