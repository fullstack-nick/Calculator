document.addEventListener("DOMContentLoaded", function () {
    const buttons = document.querySelectorAll(".button");
    const result = document.getElementById("showResult");
    let input = "";
    let calcResult = 0;

    buttons.forEach(button => {
        button.addEventListener("click", function() {
            const value = button.innerText;
            if (value === "CE") {
                input = "";
                result.innerText = input;
                calcResult = 0;
            } else if (value === "del") {
                if (calcResult != 0) {
                    input = "";
                    result.innerText = input;
                    calcResult = 0;
                } else {
                    input = input.slice(0, -1);
                    result.innerText = formatInput(input);
                }
            } else if (value === "=") {
                if (input != "") {
                    try {
                        if (isValidInput(input)) {
                            calcResult = (0, eval)(input);
                            result.innerText = "";
                            setTimeout(() => {
                                result.innerText = calcResult; 
                            }, 30);
                            input = calcResult.toString();
                        } else {
                            result.innerText = "";
                            setTimeout(() => {
                                result.innerText = "Invalid Input"; 
                            }, 30);
                            input = "";
                        }
                    } catch (e) {
                        result.innerText = "";
                        setTimeout(() => {
                            result.innerText = "Error"; 
                        }, 30);
                        input = "";
                    }
                }
            } else {
                input += value;
                result.innerText = formatInput(input);
            }
        })
    })

    function clickButtonByText(text) {
        const target = Array.from(buttons).find(button => button.innerText === text);
        if (target) {
            target.click();
        }
    }

    function clickButtonById(id) {
        const target = document.getElementById(id);
        if (target) {
            target.click();
        }
    }

    document.addEventListener("keydown", function(event) {
        if (event.ctrlKey || event.metaKey || event.altKey) {
            return;
        }

        const key = event.key;

        if (/^[0-9]$/.test(key)) {
            clickButtonByText(key);
            event.preventDefault();
            return;
        }

        if (key === ".") {
            clickButtonByText(".");
            event.preventDefault();
            return;
        }

        if (key === "+") {
            clickButtonById("btt_1");
            event.preventDefault();
            return;
        }

        if (key === "-") {
            clickButtonById("minus_btt");
            event.preventDefault();
            return;
        }

        if (key === "*") {
            clickButtonById("multiply_btt");
            event.preventDefault();
            return;
        }

        if (key === "/") {
            clickButtonById("division_btt");
            event.preventDefault();
            return;
        }

        if (key === "Enter" || key === "=") {
            clickButtonById("equal_btt");
            event.preventDefault();
            return;
        }

        if (key === "Backspace") {
            clickButtonById("del_btt");
            event.preventDefault();
            return;
        }

        if (key === "Delete" || key === "Escape") {
            clickButtonById("clear_btt");
            event.preventDefault();
        }
    })
    function isValidInput(input) {
        const validPattern = /^[0-9+\-*/().\s]*$/;
        return validPattern.test(input);
    }

    function formatInput(input) {
        // Add spaces around operators (+, -, *, /)
        return input.replace(/([+\-*/])/g, ' $1 ');
    }

})
