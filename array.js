/*let data = ["two years", "B.Tech", "Licences", "Fullstack"];
console.log(data[1]);
console.log(data.length);
let newData = "hello"
data.push(newData);
console.log(data);
data.pop()
console.log(data);

data.pop()
console.log(data);

//Array with multiple data types
/*let description = ["sarfaraz", 21, true];

let cards = [7, 4]
cards.push(6)
console.log(cards);*/

/*for(let count = 10; count<=100; count+=10){
    console.log(count);
}*/

/*let data = ["two years", "B.Tech", "Licences", "Fullstack", "❤️"];
for(let i=0; i<data.length; i++){
    console.log(data[i]);
}

let cards = [7, 3, 9];
for(let j=0; j<=cards.length; j++){
    console.log(cards[j]);
}*/

let sentence = ["hello", "my", "name", "is", "Sarfaraz"];
let greetingEl = document.getElementById("greeting-el");
for(let i = 0; i<sentence.length; i++){
    greetingEl.textContent += sentence[i] + " ";
}


