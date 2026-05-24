"use strict";
//this is the total and resturant name elements:
const totalBillElement = document.getElementById("total");
const resturantNameElement = document.getElementById("resturant-name");
//the hidden own precentage element and input
const ownPrec = document.querySelector(".info-wrapper-own-prec");
const ownPrecInput = document.getElementById("own-prec");
//this are the options elements:
const selectOptions = document.getElementById("prec");
//this are the table elements
const resturantNameTr = document.querySelector(".resturant-name-tr");
const resturantBillTr = document.querySelector(".resturant-bill-tr");
const resturantTipTr = document.querySelector(".resturant-tip-tr");
const resturantSumTr = document.querySelector(".resturant-sum-tr");
//the message element and btn element
const message = document.querySelector(".message");
const btn = document.querySelector(".btn");
//field Form Check ;
let fieldFormCheck = false;
// the functions
//displays messages
function displayMessage(msg) {
  if (!msg) {
    return console.warn("this function needs a string!");
  } else {
    return (message.textContent = msg);
  }
}
//tip calculation
function calcTip(bill) {
  if (!Number(bill) || !selectOptions.value) {
    return displayMessage("you need to fill the bill amount and choose a tip ");
  } else if (
    !Number(bill) ||
    (selectOptions.value === "own" && !ownPrecInput.value)
  ) {
    return displayMessage("you need to fill the bill amount and choose a tip ");
  } else {
    const calc =
      selectOptions.value === "own" ? ownPrecInput.value : selectOptions.value;
    return (bill * calc) / 100;
  }
}
//displayes the result of the calculations
function displayResult() {
  const bill = Number(totalBillElement.value);
  const tip =
    selectOptions.value === "own" ? ownPrecInput.value : selectOptions.value;

  const resturantName = resturantNameElement.value;
  const tipAmount = calcTip(bill);

  if (!bill || !tip) {
    return calcTip();
  } else {
    fieldFormCheck = true;
    const result = `you paid ${bill} ₪, the tip was ${tipAmount} ₪, the total was ${bill + tipAmount} ₪, at ${resturantName ? resturantName : "resturant"}`;
    return displayMessage(result);
  }
}
function createTable(addClass, value, parentElement) {
  const getElementByClass = document.getElementsByClassName(addClass).length;
  if (getElementByClass >= 4) {
    parentElement.querySelectorAll("td")[0].remove();
  }
  const createdElement = document.createElement(`td`);
  createdElement.classList.add(`${addClass}`);
  createdElement.textContent += `${value}`;
  parentElement.appendChild(createdElement);
}
//displays the table
function addToTable() {
  if (fieldFormCheck) {
    createTable(
      "td-resturant-name",
      `${
        resturantNameElement.value.length > 0
          ? resturantNameElement.value
          : "resturant"
      } `,
      resturantNameTr,
    );
    createTable("td-bill", `${totalBillElement.value} ₪`, resturantBillTr);
    createTable(
      "td-tip",
      `${calcTip(Number(totalBillElement.value))} ₪`,
      resturantTipTr,
    );
    createTable(
      "sum-td",
      `${Number(totalBillElement.value) + calcTip(Number(totalBillElement.value))} ₪`,
      resturantSumTr,
    );
    fieldFormCheck = false;
  }
}
btn.addEventListener("click", () => {
  displayResult();
  setTimeout(() => {
    displayMessage("here will be displayed the sum of the bill and tip");
  }, 5000);
  setTimeout(addToTable, 5000);
});

selectOptions.addEventListener("change", (e) => {
  if (e.target.value === "own") {
    ownPrec.classList.remove("hidden");
  } else {
    ownPrec.classList.add("hidden");
  }
});
