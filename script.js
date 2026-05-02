window.addEventListener("scroll", function () {
  const nav = document.querySelector("nav");
  if (window.screenY > 50) {
    nav.style.background = "#000000";
  } else {
    nav.style.background =
      "linear-gradient(to bottom,rgba(0,0,0,0.8),transparent)";
  }
});
document.querySelector(".btn-start").addEventListener("click", function () {
  const input = document.querySelector(".hero-form input");
  if (input.value === "") {
    alert("Please Enter your Email First");
  } else {
    alert("welcome to WanosFlix");
  }
});
