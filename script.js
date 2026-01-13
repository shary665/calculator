const equalsBtn = document.getElementById("equals-btn");
let displayCal = document.getElementById("display-cal");
let displayResult = document.getElementById("display-result");
const clearBtn = document.getElementById("clear-btn");
const removeBtn = document.getElementById("remove-btn");

let Calculation = '';
let result = '';



const numbers = document.querySelectorAll(".container .num-btn");
const Operators = document.querySelectorAll(".container .operator-btn");

Operators?.forEach(element => {
  element.addEventListener("click",() =>{
   let op = document.createElement("span");
   op.classList.add("op");
   op.innerText = element.textContent;
    Calculation += op.innerText;
    if(displayCal)
    displayCal.append(op);
  })
})

numbers?.forEach(element => {
  element.addEventListener("click", () => {
    Calculation += element.textContent;
    if(displayCal)
    displayCal.innerHTML += element.textContent;
  });
});

equalsBtn?.addEventListener("click", () =>{
  let result = eval(Calculation);
  if(displayResult)
  displayResult.textContent = Number(result.toFixed(8)).toString();
})

clearBtn?.addEventListener("click", () => {
  Calculation = '';
  result = '';
  if(displayCal)
  displayCal.textContent = Calculation;
   
  if(displayResult)
  displayResult.textContent = result;
})

removeBtn?.addEventListener("click",() =>{
  Calculation = Calculation.slice(0, -1);
  if(displayCal)
  displayCal.textContent = Calculation;
})