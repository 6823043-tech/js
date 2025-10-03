// const hello = document.getElementById("demo")

// hello.textContent = "kdnvuuvh";
const num1 = document.getElementById("input1");
const num2 = document.getElementById("input2");
const plus = document.getElementById("button1");
const equals = document.getElementById("button");
const out = document.getElementById("output");

let sum = 0;

plus.addEventListener("click", () => {
  let a = Number(num1.value);
  let b = Number(num2.value);
  sum = a + b;
});

equals.addEventListener("click", () => {
  out.textContent = "Niilber : " + sum;
});

const num3 = document.getElementById("input3");
const num4 = document.getElementById("input4");
const sda = document.getElementById("button2");
const medq = document.getElementById("button3");
const aa = document.getElementById("output1");

let suga = 0;

sda.addEventListener("click", () => {
  let a = Number(num3.value);
  let b = Number(num4.value);
  suga = a * b;
  console.log(suga);
});

medq.addEventListener("click", () => {
  aa.textContent = suga;
});
