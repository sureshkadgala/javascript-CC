div = document.querySelector(".div1");
div.textContent = "Hey Hi Welcome To My Website";
div.style.backgroundColor = "red";
div.style.color = "white";
div.style.fontSize = "1.5rem";
div.style.padding = "20px";
div.style.textAlign = "center";

body = document.querySelector("body");
let para = document.createElement("p");
para.textContent = "sureshkadagala";
body.prepend(para); //prepend adds to starting

let username = document.querySelector(".s");
username.classList.add("k");
//username.classList.remove("k");

box = document.querySelectorAll(".box");
box[0].textContent = "first";
box[1].textContent = "second";
box[2].textContent = "third";

// we can change the content by using forEach

box.forEach((element) => {
  element.textContent = "hello";
});
