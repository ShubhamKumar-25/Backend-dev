// const company = "Microsoft";
// function employee(){
//     let name = "Rohan Gupta";

const { use } = require("react");

//     function intro(){
//         console.log(company);
//         console.log(name);
//     }
//     return intro();
// }
// employee();


// // Closure
// function outer(){
//     let money = 1000;
//     return function inner(){
//         console.log(money);
//     }
// }
// const myPocket = outer();
// myPocket();


// // Promise
// const myPromise = new Promise((resolve, reject) => {
//     let delivered = false;
//     if (delivered) {
//         resolve("Package delivered successfully!");
//     } else {
//         reject("Package not delivered.");
//     }
// });
// myPromise.then((data) => {
//     console.log(data);
// })
// .catch((error) => {
//     console.log(error);
// })
// .finally(() => {
//     console.log("Thank you for using our delivery service.");
// });

// // promise using setTimeout
// function fetchData(){
//     return new Promise((resolve, reject) => {
//         setTimeout(() => {
//             resolve("Data fetched successfully!");
//         }, 2000);
//     });
// }

// fetchData()
// .then((data) => {
//     console.log(data);
// })
// .catch((error) => {
//     console.log(error);
// })
// .finally(() => {
//     console.log("Data fetching process completed.");
// })

// Another ways of Promise
// function orderCoffee() {
//     return Promise.resolve("Coffee ordered successfully!");
// }

// orderCoffee()
// .then((data) => {
//     console.log(data);
// })

// Promise Using async and await
// function getUser(){
//     return Promise.resolve("User fetched Successfully");
// }
// async function showUser(){
//     const data = await getUser();
//     console.log(data);
// }
// showUser();

// async await and promise using timeout
// function fetchUser(){
//     return new Promise((resolve, reject) => {
//         setTimeout(() => {
//             resolve("Hey, Rohan How are you.....")
//         }, 2000)
//     })
// }

// async function User(){
//     const data1 = await fetchUser();
//     console.log(data1);
// }
// User();

// Event Loop
// console.log("1");

// setTimeout(() => {
//     console.log("Done");
// }, 5000);

// console.log("2");

// this 
const user = {
    name: "Rohan Gupta",
    city: "Motihari",
    age: 22,
    greet: function(){
        console.log(this.name);
    }
}
user.greet();
