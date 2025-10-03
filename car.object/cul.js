let allnumber = document.getElementById(textInput2);
let bugd = {
  neg: "1",
  hoyr: "2",
  gurav: "3",
  dorov: "4",
  tav: "5",
  zurgaa: "6",
  doloo: "7",
  naim: "i8",
  ys: "9",
  arav: "0",
  nemeh: "+",
  hasah: "-",
  urjih: "*",
  huvaah: "%",
};
Object.keys(bugd).forEach((id) => {
  document.getElementById(id).addEventListener("click", () => {
    display.value += bugd[id];
  });
});
