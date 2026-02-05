let input = document.querySelector("input");
function hisonble(event, element) {
    let value = element.innerText.trim();

    if (value === "C") {
        input.value = "";
    }
    else if (value === "=") {
        if (input.value === "") {
            return;
        }
        try {
            input.value = eval(input.value);
        } 
        catch {
            input.value = "Error";
        }
    }
    else {
        input.value += value;
    }
}
