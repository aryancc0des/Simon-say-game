let gameseq=[];
let userseq=[];

let btns = {  red ,yellow, green , purple };
let level=0;
let started=false;

   let h2=document.querySelector("h2");

   document.addEventListener("keypress",function() {
    if(started===false){
    console.log("Game Startred");
    started=true;

    levelup();
   }
  });

 function gameFlash(btn) {
    btn.classList.add("flash"); 
    setTimeout(function() {
        btn.classList.remove("flash");
    },200);
 }

    function userFlash(btn){
    btn.classList.add("userflash"); 
    setTimeout(function() {
        btn.classList.remove("userflash");
    },250);
 }


   function levelup(){
    userseq=[];
    level++;
    h2.innerText=`Level ${level}`;

    let randIdx=Math.floor(Math.random()*3);
    let randColor=btns[randIdx];
    let randBtn = document.querySelector(`.${randColor}`);


    gameseq.push(randColor);
    console.log(gameseq);

    gameFlash(randBtn);
   }

 function checkAnswer(idx) {
  //console.log(`current level: ${level}`);
  let idx = level-1;
    if(userseq[idx]===gameseq[idx]){
        if(userseq.length===gameseq.length){
            setTimeout(levelup,1000); {
        }
    }
 }else{
    h2.innerHTML="Game Over,Your score was = <b> ${level} </b> <br> Press Any Key to Restart";
    document.querySelector("body").style.backgroundColor="red";
    setTimeout(function() {
document.querySelector("body").style.backgroundColor="white";
    },150), 
    reset();

 }
 }
 function btnPress() {
   
    let btn=this;
    userFlash(btn);

    userColor = btn.getAttribute("id");
    userseq.push(userColor);
    console.log(userseq);
    checkAnswer( userseq.length-1);
}
let allBtns=document.querySelectorAll(".btn");
 for(btn of allBtns) {
    addEventListener("click",btnPress);
 }
function reset() {
    level=0;
    gameseq=[];
    userseq=[];
    started=false;
}