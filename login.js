"use strict";

document.getElementById("loginBtn").addEventListener("click", function (event) {
  event.preventDefault();

  const mobileNumber = "01881457982";
  const pinNumber = "2236";

  const mobileInput = document.getElementById("mobile").value;
  const pinInput = document.getElementById("pin").value;

  if (mobileNumber === mobileInput && pinNumber === pinInput) {
    window.location.href = "./main.html";
  } else {
    alert("Please Provide Valid Credentials");
  }
});
