const display = document.getElementById("display");
const keys = document.querySelector(".keys");

let current = "0";       // what's on the screen
let previous = null;     // the first number
let operator = null;     // + − × ÷
let resetNext = false;   // should the next number start fresh?

function updateDisplay() {
  display.textContent = current;
}

function inputNumber(num) {
  if (current === "0" || resetNext) {
    current = num;
    resetNext = false;
  } else {
    current += num;
  }
}

function inputDecimal() {
  if (resetNext) {
    current = "0.";
    resetNext = false;
    return;
  }
  if (!current.includes(".")) {
    current += ".";
  }
}

function calculate() {
  const a = parseFloat(previous);
  const b = parseFloat(current);
  let result;

  if (operator === "+") result = a + b;
  if (operator === "−") result = a - b;
  if (operator === "×") result = a * b;
  if (operator === "÷") {
    if (b === 0) return "Error";
    result = a / b;
  }

  return String(Math.round(result * 1e10) / 1e10);
}

function chooseOperator(op) {
  if (operator && !resetNext) {
    current = calculate();
    if (current === "Error") {
      previous = null;
      operator = null;
      resetNext = true;
      return;
    }
  }
  previous = current;
  operator = op;
  resetNext = true;
}

function equals() {
  if (operator === null) return;
  current = calculate();
  operator = null;
  previous = null;
  resetNext = true;
}

function clearAll() {
  current = "0";
  previous = null;
  operator = null;
  resetNext = false;
}

function deleteLast() {
  if (resetNext) return;
  current = current.length > 1 ? current.slice(0, -1) : "0";
}

function percent() {
  current = String(parseFloat(current) / 100);
}

keys.addEventListener("click", function (event) {
  const btn = event.target.closest("button");
  if (!btn) return;

  if (btn.dataset.number !== undefined) inputNumber(btn.dataset.number);
  else if (btn.dataset.operator !== undefined) chooseOperator(btn.dataset.operator);
  else if (btn.dataset.action === "decimal") inputDecimal();
  else if (btn.dataset.action === "equals") equals();
  else if (btn.dataset.action === "clear") clearAll();
  else if (btn.dataset.action === "delete") deleteLast();
  else if (btn.dataset.action === "percent") percent();

  updateDisplay();
});

document.getElementById("year-text").textContent =
  "© " + new Date().getFullYear() + " My Calculator";

document.addEventListener("keydown", function (event) {
  const key = event.key;

  if (key >= "0" && key <= "9") inputNumber(key);
  else if (key === ".") inputDecimal();
  else if (key === "+") chooseOperator("+");
  else if (key === "-") chooseOperator("−");
  else if (key === "*") chooseOperator("×");
  else if (key === "/") chooseOperator("÷");
  else if (key === "Enter" || key === "=") equals();
  else if (key === "Backspace") deleteLast();
  else if (key === "Escape") clearAll();
  else return;

  updateDisplay();
});
