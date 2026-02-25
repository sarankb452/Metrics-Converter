/*
1 meter = 3.281 feet
1 liter = 0.264 gallon
1 kilogram = 2.204 pound
*/

let inputEl = document.getElementById("input-el")
let buttonEl = document.getElementById("button-el")

let meter=0
let feet=0
let liter=0
let gallon=0
let kilogram=0
let pound =0
buttonEl.addEventListener('click', function()
{
  let number= Number(inputEl.value)
  feet = number * 3.281
  meter= number / 3.281
  gallon= number* 0.264
  liter= number/ 0.264
  pound = number * 2.204
  kilogram = number / 2.204
  
  
  
})