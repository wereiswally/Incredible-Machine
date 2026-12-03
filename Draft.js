
const question = require("readline-sync")
const {Board, Button, Led, Motion, Piezo} = require("johnny-five");

const board = new Board({
    port: "COM3"
});


//variables
board.on("ready", () => {

    //////////////////// Components ///////////////////////////////////
   
    const resetButton = new Button (11);

    const Rlight = new Led (7);
    const Glight = new Led(6);

    const Buzzer = new Piezo(8);

    const inSensor = new Motion(3); //Blue
    const outSensor = new Motion(2); //Green


   //////////////////////// Variables ///////////////////////////////////////

    // capacity can be increaced for irl practice but set at 10 for testing
   
    const totalCapacity = 10;//total number of people that can be in the shop
   
   
    let capacity = 0;// current capacity

   
    let maxCounter = 0;// max total for that day


   
    let full = false;// if the capacity is met full will be made true

    let history = [];// all of the maxCapacity

//////////////////////////// Functions /////////////////////////////////////////////////////

function activated(){
   
    console.log("Shop Capacity Moitor Activated");

    update();
    inSensor.on("calibrated", function() {

    console.log("entrace calibrated");
   
    });

    // triggers on entrance adds to capacity and buzzes
    inSensor.on("motionstart", function() {

        console.log("person entered");
        if(capacity < totalCapacity){
            capacity += 1;
            maxCounter += 1;
            update();
        }else{
            console.log("SHOP FULL!");

            buzzer();
        };
    });
   
   
// checks people leaving
    outSensor.on("calibrated", function() {
    console.log("exit calibrated");
    });
    outSensor.on("motionstart", function() {
        console.log("person exiting");
        if(capacity > 0){
            capacity -= 1;
        };
       
        update();
   
    });

};


function greenLight (full){
   // green light will be on when there is still space for more people in the shop
    if(full === false){
        Glight.on();
    }else{
        Glight.off();
    };

}

function redLight (full){
    // red light will be on when the shop has meant its capacity
    if(full===true){
        Rlight.on();
    }else{
        Rlight.off();
    }; 
}

function buzzer (){
    Buzzer.tone(880, 500);
}

function checkCapacity(){
    if (capacity == totalCapacity){
        full = true;
    }else{
        full = false
    };

    return full
};

function update(){
    full = checkCapacity();

    greenLight(full);
    redLight(full);

    console.log("People in shop: " + capacity);
    console.log("Shop Full: " + full )
};



resetButton.on("press",function() {
    history.push(maxCounter)
    capacity = 0;
    maxCounter = 0;
    update();
});

////////////////////// begin program ///////////////////////////////////
activated();
});