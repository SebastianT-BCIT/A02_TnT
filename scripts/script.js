"use strict";

document.addEventListener("DOMContentLoaded", function () {
  let resetBtn = document.getElementById("reset-btn");
  resetBtn.addEventListener("click", function (e) {
    window.scrollTo({ top: 0, left: 0, behavior: "smooth" });
    document.getElementById("fullName").focus();
  });

  let magicSelect = document.getElementById("how-hear");

  magicSelect.addEventListener("change", function (e) {
    let magicDetails = document.querySelector(".magic-details");
    if (magicSelect.value === "magic" || magicSelect.value === "other") {
      document.getElementById("magic").setAttribute("required", "true");
      magicDetails.classList.add("show");
    } else {
      magicDetails.classList.remove("show");
      document.getElementById("magic").removeAttribute("required");
    }
  });

  let yearSpan = document.querySelector(".year");
  let currentYear = new Date().getFullYear();
  yearSpan.textContent = currentYear;
});
