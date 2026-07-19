//task-1

function second() {
    console.log("Second");
}

function first() {
    console.log("First");
    second();
}

first();

//task-2

console.log("Hello");

setTimeout(function () {
    console.log("World");
}, 2000);

//task-3

console.log("One");

setTimeout(function () {
    console.log("Two");
}, 1000);

console.log("Three");

//task-4

function greet(name, callback) {
    console.log("Hello " + name);
    callback();
}

function bye() {
    console.log("Welcome");
}

greet("Thomas", bye);
