let k = "000101010101110011";
let newK = "";
let amountFlips = 0;
let arrayBinary = [];
function updateView() {
    document.getElementById("app").innerHTML = /*HTML*/ `
    <p>To go from ${k} to all 1 it takes ${changeToOnes()} changes</p>
    ${showArray()}
    `
}

function changeToOnes() {
    let x = k.length - 1;
    newK = k;
    for(let i = x; i >= 0; i--){
        if(newK[i] == 0){
           changeSpaces(i)
           amountFlips++
           addArray()
        }
    }
    return amountFlips
}

function changeSpaces(index) {
    let flipNumber = newK.substring(0, index + 1)
    let flippedNumber = "";
    for(let i = 0; i < index + 1; i++){
        if(newK[i] == 0){
            flippedNumber += "1"
        }
        else {
            flippedNumber += "0"
        }
    }
    newK = flippedNumber + (newK.substring(index + 1).length > 0 ? newK.substring(index + 1) : "")
    
}

function addArray() {
    arrayBinary.push(newK)
}

function showArray() {
    html = "<div>"

    arrayBinary.forEach(element => {
        html += "<p>" + element + "</p>"
        
    });
    return html
}