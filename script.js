// 1. Welcome Message
window.addEventListener("load", function () {
    console.log("Welcome to Poojitha's Portfolio!");
});

// 2. Smooth Scrolling
document.querySelectorAll('nav a').forEach(function (link) {
    link.addEventListener("click", function (event) {
        const target = document.querySelector(this.getAttribute("href"));

        if (target) {
            event.preventDefault();
            target.scrollIntoView({
                behavior: "smooth"
            });
        }
    });
});

// 3. Show Current Year in Footer
const footer = document.querySelector("footer p");

if (footer) {
    footer.textContent =
        "© " + new Date().getFullYear() +
        " Poojitha. All Rights Reserved.";
}

// 4. Button Click Message
const button = document.querySelector(".btn");

if (button) {
    button.addEventListener("click", function () {
        console.log("Welcome to my portfolio!");
    });
}

// 5. Project Card Animation
const projects = document.querySelectorAll(".project");

projects.forEach(function (project) {
    project.addEventListener("mouseenter", function () {
        project.style.transition = "0.3s";
    });
});

console.log("Portfolio JavaScript Loaded Successfully!");