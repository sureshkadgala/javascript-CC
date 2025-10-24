// accessing body element in javascript
let body = document.querySelector("body"); //tagname
let box1 = document.querySelector("#box1"); //id

// creating a element in javascript
let p = document.createElement("p"); //tagname

// created content of the paragraph
p.textContent = "this para is created in javascript";

// inserting into index.html taking reference of body

body.append(p); //node.append(element);//append adds element in body from last

// creating a element in javascript
let div = document.createElement("div");

// created content of the div
div.textContent = "this div  is created in javascript";
div.style.border = "2px solid black";
div.style.padding = "15px";

// inserting into index.html taking reference of body

// body.prepend(div); //node.prepend(element);//prepend adds element in body from first

box1.after(div); //div the content created using div tag
box1.before(p); // p the para content created by p tag

// EXERCISE
// create a new button element give it a text click me back ground color: red, color:white; Insert the button as the first element of the body tag.

let button = document.createElement("button"); // creates button in java script

button.textContent = " click me ";
body.append(button); //using "append" to display button in the end of the body
//body.prepend(b); // using "prepend" tp display button in the starting of the body
button.style.backgroundColor = "red";
button.style.color = "white";
button.style.border = "none";

let H = document.querySelector("#hello");
H.classList.add("sandeep"); // "add" connects the style and html
//H.classList.remove("sandeep"); // "remove" removes the connection
