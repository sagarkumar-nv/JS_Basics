// ES6 Features

"use strict" 

let name = "sagar";
console.log(name);


const pie = 3.14;
//pie = 4;    //const can't re-initialize
console.log(pie);

//Normal function
function add(a, b){
    let sum = a + b;
    console.log(sum);
}
add(45, 49);

//Arrow Function
const add1 = (a, b) => a + b;
    console.log(add1(2, 3));

// Array Destructuring  
const number = [1, 2, 3, 4, 5];
const [first, second] = number;
console.log(first);
console.log(second)

//Object Destructuring
const obj = {
    first_name: "Sagar",
    last_name:"kumar",
    age: 22,
    location: "Ahmedabad"
};
const { first_name, last_name, age } = obj;
console.log(`${first_name} ${last_name} is ${age} year old.`);  //destructuring allows us to extract the values from array or object.


//spread operators
const arr = [1, 2, 3, [40, 50]];
const arr1 = [...arr];
arr1[3][1] = 100;   //spread operator create a shallow copy of original array.
console.log(arr1)
console.log(...arr);

//rest operators
const newArr = [10, 20, 30, [35, 45, 55]];
const [start, ...rest ] = newArr;
console.log(start);
console.log(rest);

function printValues(...Arr) {      //rest while passing arguement
    console.log(Arr);
}
printValues(...newArr)      // spread while calling

//Template literals is introduced in ES6 for string Manipulation.

//modules: import, export
//created an file math.js and export it.
export const addition = (a, b) => a + b;
export const subtraction = (a, b) => a - b;

//using in another file
//import { addition, subtraction } from "math.js";

//callback: functions passed as an arguements in another functions
//Problems: Hard to read when nested, Leads to callback hell
function fetchData(callback) {
  setTimeout(() => {
    callback("Data received");
  }, 1000);
}

fetchData((result) => {
  console.log(result);
});

//A Promise represents the eventual completion or failure of an asynchronous operation and allows chaining using .then() and .catch().
function fetchData1() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve("Data received");
    }, 1000);
  });
}

fetchData1()
  .then((result) => console.log(result))
  .catch((err) => console.error(err));



// async await: JavaScript is single-threaded, but many operations like: API calls, Database queries, Timers, take time.
//If JavaScript waited for these tasks, the entire program would freeze.
//So JavaScript uses asynchronous programming.

//try / catch is used to handle runtime errors in JavaScript, especially in asynchronous code with async/await, without crashing the program.
async function fetchDataNew(){
    try{
    let api = await fetch("https://fakestoreapi.com/products");
    let data = await api.json();
    console.log(data);
    }
    catch(err){
        console.log("Error:", err);
    }
}
fetchDataNew();

//Event Loop: The event loop is a mechanism that allows JavaScript to handle asynchronous operations by coordinating between the call stack, Web APIs, and task queues.

//The call stack is where JavaScript executes synchronous code, one function at a time. Follows LIFO (Last In, First Out).

// Web APIs are browser-provided features that handle async tasks outside the call stack. example: setTimeout, fetch, DOM events.

//Micro Tasks: High-priority tasks executed immediately after the call stack is empty. example: .then(), await.

//Macro Tasks: Lower-priority tasks executed after microtasks are completed. example: setTimeOut, setInterval.

//Execution context : Call Stack → Microtask Queue → Callback Queue

// example
console.log("Start");
setTimeout(() => console.log("Timeout"), 0);
Promise.resolve().then(() => console.log("Promise"));
console.log("End");     //op: start -> End -> Promise -> Timeout.
