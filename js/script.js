const display = document.getElementById('display');

function  appendToDisplay(el){
    display.value += el;
}
function clearDisplay(){
    display.value='';
}

function calculate(){
    try{
        display.value= eval(display.value)
    }
    catch(error){
        alert('Please provide the second member to perform the calculation')
    };
    
}
