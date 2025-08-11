const inputEl = document.getElementById("input");
const errorEl = document.getElementById("error");
const resultEl = document.getElementById("result");

let errorTime;
let resultTime;

function updateResult() {
    const inputValue = inputEl.value.trim();
    if (inputValue === "") {
        errorEl.textContent = "Por favor, insira um valor.";
        resultEl.textContent = "";
        return;
    }

    const value = parseFloat(inputValue);
    if (isNaN(value)) {
        errorEl.textContent = "Por favor, insira um número válido.";
        resultEl.textContent = "";
        return;
    }

    errorEl.textContent = "";
    const kgToLb = value * 2.20462;
    const lbToKg = value / 2.20462;

    resultEl.innerHTML = `
        <p>${value} kg é igual a ${kgToLb.toFixed(2)} lb</p>
        <p>${value} lb é igual a ${lbToKg.toFixed(2)} kg</p>`;    
}

inputEl.addEventListener("input", updateResult);