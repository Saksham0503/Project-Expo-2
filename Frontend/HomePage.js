document.addEventListener("DOMContentLoaded", () => {
    const header = document.querySelector("header");

    window.addEventListener("scroll", () => {
        if (window.scrollY > 50) {
            header.style.background = "rgba(255, 255, 255, 0.9)";
            header.style.boxShadow = "0 4px 10px rgba(0, 0, 0, 0.1)";
        } else {
            header.style.background = "rgba(255, 255, 255, 0.1)";
            header.style.boxShadow = "none";
        }
    });
});

function login() {
    alert("Redirecting to Login Page...");
}
