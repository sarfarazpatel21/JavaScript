/*let castles = {
    style: "medieval",
    location: "Scotland",
    isHaunted: true,
    rooms: 10,
    people: ["king", "queen", "knight", "servant"]
}

console.log(castles.style);
console.log(castles.people);*/


//object 
let person = {
    name: "Sarfaraz",
    age: 21,
    country: "India"
}

function logData(){
    return person.name + " " + "is" + " " + person.age + " " + "years old and lives in" + " " + person.country;
}
console.log(logData());


//conditional statements
let age = 15;
if(age < 6) {
    console.log("The ticket id free");
}else if(age < 18 ){
    console.log("child Discount");
} else if(age <=26 ){
    console.log("Student discount")
}else if(age <= 66 ){
    console.log("full prize");
}else if(age>66){
    console.log("Senior citizen discount");
}


//array practice
let largeCounries = ["Tuvalu", "India", "USA", "Indonesia", "Monaco"];
//largeCounries.push("China", "Pakistam")
//console.log(largeCounries)

largeCounries.pop();
largeCounries.push("Pakistan");
largeCounries.shift();
largeCounries.unshift("China");
console.log(largeCounries);

//logical opearor
let dayOfMonth = 13;
let weekday = "Friday";
if(dayOfMonth === 13 && weekday === "Friday"){
    console.log('😱');
}

let hands = ["Rock", "Paper", "Scissors"];

function getHand(){
    let randomIndex = Math.floor(Math.random() * 3) ;
    return hands[randomIndex];
}

console.log(getHand());


