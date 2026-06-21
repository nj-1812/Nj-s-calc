const display = document.getElementById("display");

// Adds numbers and operators to the screen
function appendValue(value) {
    display.value += value;
}

// Clears the screen completely
function clearDisplay() {
    display.value = "";
}

// Calculates the result of the math expression
function calculate() {
    try {
        // eval() takes the string on the screen and does the math
        display.value = eval(display.value);
    } catch (error) {
        // If the user inputs something invalid like "5++5"
        display.value = "Error";
        setTimeout(clearDisplay, 1500); // Clears the error after 1.5 seconds
    }
}