let para = document.getElementById("para");
let name = document.getElementById("name");
let age = document.getElementById("age");
para.style.fontSize = "40px";
para.style.fontWeight = "600";

let button = document.querySelector("button");
button.addEventListener("click", function (event) {
  event.preventDefault();

  if (age.value === "" || name.value === "") {
    window.alert("we need both name and age");
    return;
  }
  if (age.value >= 18) {
    console.log(`${name.value} eligible for driving`);
    para.style.color = "green";
    para.innerText = "eligible";
  } else {
    console.log(`${name.value} not eligible for driving license`);
    para.style.color = "red";

    para.innerText = "Not Eligible";
  }
});
