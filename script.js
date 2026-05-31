const display = document.getElementById("numbers");
const buttons = document.querySelectorAll(".btn");
buttons.forEach(btn => (
    btn.addEventListener("click", () => {
        const value = btn.value;
        if(btn.classList.contains("number")) {
            digitButton(value);
        }else if(btn.classList.contains("operator")) {
            setOperator(value);
        }else if(btn.classList.contains("equal")) {
            equalButton();
        }else if(btn.classList.contains("clear")) {
            clearButton();
        }
    })
));

let firstNumber = "";
let operator = "";
let secondNumber = "";
function digitButton(digit) {
    if(operator === "") {
        firstNumber += digit;
        display.value= firstNumber;
    } else {
        secondNumber += digit;
        display.value = secondNumber;
    }
};

function equalButton() {
    if(!firstNumber || !secondNumber || !operator) return;
    let result;
    const a = Number(firstNumber);
    const b = Number(secondNumber);
    if(operator === "+") {
        result = a + b;
    }else if(operator === "-") {
        result = a - b;
    }else if(operator === "*") {
        result = a * b;
    }else if(operator === "/") {
        result = b === 0 ? "error" : a / b;
    }
    display.value = result;
    firstNumber = String(result);
        secondNumber = "";
        operator = "";


};

function setOperator(op) {
    if(!firstNumber) return;
    operator = (op);
    display.value = op;
};

function clearButton() {
    firstNumber = "";
    secondNumber = "";
    operator = "";
    display.value = "0";
};
       