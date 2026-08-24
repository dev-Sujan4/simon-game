let gameSeq = [];
let userSeq = [];

let btns = ["yellow", "red", "purple", "green"];

let started = false;
let level = 0;

let h2 = document.querySelector("h2");

document.addEventListener("keypress", function () {
  if (started == false) {
    console.log("game start");
    started = true;
    levelUp();
  }

});

function btnFlash(bt) {
  bt.classList.add("flash");
  setTimeout(function () {
    bt.classList.remove("flash");
  }, 150);
}

function userFlash(bt) {
  bt.classList.add("userflash");
  setTimeout(function () {
    bt.classList.remove("userflash");
  }, 150);
}

function levelUp() {
  userSeq =[]
  level++; 
  h2.innerText = `level ${level}`;

  let randIdx = Math.floor(Math.random() * btns.length);
  let randCol = btns[randIdx];
  let randBtn = document.querySelector("." + randCol);
  gameSeq.push(randCol);
  console.log(gameSeq);
  btnFlash(randBtn);
}

function checkAnswer(idx){
// console.log(`current level: ${level}`)
if (userSeq[idx]===gameSeq[idx]){
  if (userSeq.length== gameSeq.length){
     setTimeout(levelUp,1000);
  }
}else{
  h2.innerHTML= `Game over! your score was ${level} .please click any button to start again` 
  reset()
}
}


function btnPress() {
    console.log(this)
let btn = this;
userFlash(btn);

let userColor = btn.getAttribute("id");
userSeq.push(userColor)
checkAnswer(userSeq.length-1);
} 

let allBtns = document.querySelectorAll(".btn");
for (let btn of allBtns) {
  btn.addEventListener("click", btnPress);
}


function reset (){
  document.body.classList.add("wrongflash");
  setTimeout(function(){
    document.body.classList.remove("wrongflash")
  } , 100) 
  started = false
  gameSeq = []
  userSeq = []
  level = 0
}