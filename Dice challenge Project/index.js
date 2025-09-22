//dice 1 random number
var randomNumber1 = Math.floor(Math.random() * 6) + 1;
var diceNo = "dice" + randomNumber1 +".png";
document.querySelector(".img1").src="./images/"+diceNo;

//dice2 random number

var randomNumber2 = Math.floor(Math.random() * 6) + 1;
var diceNo2 = "./images/dice" + randomNumber2 +".png";
document.querySelector(".img2").setAttribute("src", diceNo2);

// check the winner
if(randomNumber1 > randomNumber2){
    document.querySelector("h1").innerText="Play 1 Wins";

}else if (randomNumber2 > randomNumber1){
    document.querySelector("h1").innerText="Player 2 Wins";
}else{
    document.querySelector("h1").innerText="Draw";
}
