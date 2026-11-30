const prompt = question("readline-sync")
const board = new five.Board();
port: "COM3"

//variables
board.on("ready", () => {
const {Board, Button,Led,Motion, Piezo} = require("johnny-five");
const resetButton = new Button(11);
const armButton = new Button (11); //only one button atm
const Rlight = new Led (12); 
const Glight = new Led(13);
const Buzzer = new Piezo(); //not sure what to put in the buzzer since its on the board
const inSensor = new Motion(3); //Blue
const outSensor = new Motion(2); //Green
const board = new Board();

//this is when the machine is running, and tracking the people in the store (sensors)
function activated(){

};
//when its been deactivated, when someone has turned off the machine with the button (button)
function standby (){

};

function greenLight (){

}

function redLight (){

}

function buzzer (){

}

armButton.on("press",function() {

})
});


