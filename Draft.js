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

let history = []
//this is when the machine is running, and tracking the people in the store (sensors)
function activated(){
    // capacity can be increaced but is 10 for testing
    //total number of people that can be in the shop
    const totalCapacity = 10
   
    // current capacity
    let capacity = 0

    // max total for that day
    let maxCounter = 0


    // if the capacity is met full will be made true
    let full = false

    inSensor.on("calibrated", function() {
    console.log("calibrated");
    });

    // triggers when sensor finds motion adds to capacity and buzzes
    inSensor.on("motionstart", function() {
    console.log("movement detected");
    capacity += 1
    maxCounter += 1
    buzzer()
    });
   
    inSensor.on("motionend", function() {
    console.log("motionend");
    });
   
    if (capacity == totalCapacity){
        full = true;
    };
    //greenLight(full)

};
//when its been deactivated, when someone has turned off the machine with the button (button)
function standby (capacity){
    if (system_armed == true){
        if (armButton.isPressed){
            system_armed = false;
            capacity = 0;
            Glight.off();
            Rlight.off();
            console.log("System is now in standby mode");
        }
};

function greenLight (full){
   
    do{
        Glight.on();
    }while(full != false);

}

function redLight (full){

    do{
        Rlight.on();
    }while(full != true);
}

function buzzer (){

}

armButton.on("press",function() {
    maxCounter = activated();
    let system_armed = true;
    redLight();
    history.push(maxCounter)
    standby(capacity);
})
}});


