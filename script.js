// Highlight section on click
document.querySelectorAll("nav a").forEach(link => {
  link.addEventListener("click", () => {
    document.querySelectorAll("section").forEach(sec => sec.style.background = "");
    const id = link.getAttribute("href");
    document.querySelector(id).style.background = "#f0f0f0";
  });
});
