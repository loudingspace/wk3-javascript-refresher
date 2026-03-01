document
  .querySelector("#button1")
  .addEventListener("click", () => console.log("clicked oh yes"));
document
  .querySelector("#button2")
  .addEventListener("click", () => console.log("this was not clicked"));

setTimeout(() => {
  console.log("hi");
}, 5000);
