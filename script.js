const display = document.getElementById("display");

let input = "";

function updateDisplay() {
    display.value = input;
}

document.querySelectorAll("button").forEach(button => {

    button.addEventListener("click", () => {

        const value = button.innerText;

        switch (value) {

            case "AC":

                input = "";
                break;

            case "=":

                try {

                    input = eval(input).toString();

                } catch {

                    input = "Error";

                }

                break;

            case "⌫":

                input = input.slice(0, -1);
                break;

            default:

                input += value;

        }

        updateDisplay();

    });

});

document.querySelector(".delete").addEventListener("click", () => {

    input = input.slice(0, -1);

    updateDisplay();

});

document.addEventListener("keydown", (e) => {

    const key = e.key;

    if ((key >= "0" && key <= "9") || "+-*/.%".includes(key)) {

        input += key;

        updateDisplay();

    }

    else if (key === "Enter") {

        e.preventDefault();

        try {

            input = eval(input).toString();

        }

        catch {

            input = "Error";

        }

        updateDisplay();

    }

    else if (key === "Backspace") {

        input = input.slice(0, -1);

        updateDisplay();

    }

    else if (key === "Escape") {

        input = "";

        updateDisplay();

    }

});