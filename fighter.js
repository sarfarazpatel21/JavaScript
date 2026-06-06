let fighters = ["🐶","🐱","🐭","🐹","🐰","🦊","🐻","🐼","🐨","🐯","🦁","🐮","🐷","🐸","🐵","🐺","🦄",];

let stageEl = document.getElementById("stage-el");
let fightButton = document.getElementById("fight-button");

fightButton.addEventListener("click", function(){
    let randomIndexOne = Math.floor(Math.random() * fighters.length);
    let randomIndexTwo = Math.floor(Math.random() * fighters.length);
    stageEl.textContent = fighters[randomIndexOne] + " vs " + fighters[randomIndexTwo];
} ) 



