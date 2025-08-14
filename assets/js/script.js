const img = document.getElementById("img");
img.style.borderColor = "black";

img.addEventListener("click", function () {
  if (img.style.borderColor === "red") {
    img.style.borderColor = "black";
  } else {
    img.style.borderColor = "red";
  }
});
