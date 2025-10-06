const menuIcon = document.getElementById("menu-icon");
const menuClose = document.getElementById("menu-close");
const nav = document.getElementById("nav");

menuIcon.addEventListener("click", () => {
    nav.classList.add("active");
    menuIcon.style.display = "none";
    menuClose.style.display = "block";
});

menuClose.addEventListener("click", () => {
    nav.classList.remove("active");
    menuClose.style.display = "none";
    menuIcon.style.display = "block";
});
