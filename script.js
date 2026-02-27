const dropdowns = document.querySelectorAll(".dropdown");

dropdowns.forEach(drop => {
  const btn = drop.querySelector(".drop-btn");

  btn.addEventListener("click", () => {
    drop.classList.toggle("active");
  });
});