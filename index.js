/*
Name of the Project: Basic Calculator 
Date Started: June 10, 2026
Last Edited: June 11, 2026

Note:
Version 1
The version of this calculator does not accept the users input of numbers they want to calculate.
this only accepts whether what operators that the user want use/execute. 

 The problem:
 1. does not accept user number input. 
*/

const myText = document.getElementById("myText");
const mySubmit = document.getElementById("mySubmit");
const resultElement = document.getElementById("resultElement");

mySubmit.onclick = function(){
    const x = 10;
    const y = 5;
    operation = myText.value;

    // i dont know how to use string as an option so i am using numbers. when i am using strings it accepts whatever input and will just execute addition. 
    if(operation == 1){
        const result = x + y;
        resultElement.textContent = result;
    }
    else if (operation == 2){
        const result = x - y;
        resultElement.textContent = result;
    }
    else if (operation == 3){
        let result  = x * y;
        resultElement.textContent = result;
    }
    else if (operation == 4){
        let result = x/y;
        resultElement.textContent = result;
    }
    else{
        resultElement.textContent = 'Not in the option, idiot.';
    }
}

