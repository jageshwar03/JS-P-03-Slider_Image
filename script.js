let box1 = document.querySelector("#box1")
let box2 = document.querySelector("#box2")
let box3 = document.querySelector("#box3")
let box4 = document.querySelector("#box4")
let box5 = document.querySelector("#box5")




box1.addEventListener("click",()=>{
   box1.style.width="70%"
   box2.style.width="6%"
   box3.style.width="6%"
   box4.style.width="6%"
   box5.style.width="6%"
})

box2.addEventListener("click", () => {
  box1.style.width = "6%";
  box2.style.width = "70%";
  box3.style.width = "6%";
  box4.style.width = "6%";
  box5.style.width = "6%";
});

box3.addEventListener("click", () => {
  box1.style.width = "6%";
  box2.style.width = "6%";
  box3.style.width = "70%";
  box4.style.width = "6%";
  box5.style.width = "6%";
});

box4.addEventListener("click", () => {
  box1.style.width = "6%";
  box2.style.width = "6%";
  box3.style.width = "6%";
  box4.style.width = "70%";
  box5.style.width = "6%";
});

box5.addEventListener("click", () => {
  box1.style.width = "6%";
  box2.style.width = "6%";
  box3.style.width = "6%";
  box4.style.width = "6%";
  box5.style.width = "70%";
});