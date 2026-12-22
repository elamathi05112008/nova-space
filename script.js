
// NOVA SPACE - JavaScript

// Welcome Button
function welcome() {
    alert("🚀 Welcome to NOVA SPACE!");
}

// Navigation Smooth Scrolling
document.querySelectorAll("nav a").forEach(function(link) {
    link.addEventListener("click", function(event) {
        event.preventDefault();

        let target = document.querySelector(
            this.getAttribute("href")
        );

        if (target) {
            target.scrollIntoView({
                behavior: "smooth"
            });
        }
    });
});

// Explore Button Animation
let exploreButton = document.querySelector(".hero button");

exploreButton.addEventListener("click", function() {
    this.style.transform = "scale(0.95)";

    setTimeout(() => {
        this.style.transform = "scale(1)";
    }, 200);
});

// Service Card Animation
let cards = document.querySelectorAll(".card");

cards.forEach(function(card) {
    card.addEventListener("mouseover", function() {
        card.style.transform = "translateY(-10px)";
        card.style.transition = "0.3s";
    });

    card.addEventListener("mouseout", function() {
        card.style.transform = "translateY(0)";
    });
});

// Contact Message
console.log("NOVA SPACE Website Loaded Successfully!");

