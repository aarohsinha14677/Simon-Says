let gameSeq=[];
let userSeq=[];
let btns =["yellow","red","purple","green"];
let level = 0;
let started  = false;
let h2 = document.querySelector("h2");
document.addEventListener("keypress",function(){
    if(started==false){
        console.log("game is started");
        started = true;
        levelUp();

    }
});
function btnFlash(btn){
    btn.classList.add("flash");
    setTimer(function(){
        btn.classList.remove("flash");
    },1000);
}

function levelUp(){
    level++;
    h2.innerText = `Level ${level}`;

    // random btn choose
    let randIdx = Math.floor(Math.random()*3);
    let randColor = btns[randIdx];
    let randbtn = document.querySelector(`.${randColor}`);
    console.log(randIdx);
    console.log(randColor);
    console.log(randbtn);
    btnFlash(randbtn);
    
}


function btnPress(){
     console.log("btn was pressed");

}
    


let allBtns = document.querySelectorAll(".btn");
for(btn of allbtns){

}