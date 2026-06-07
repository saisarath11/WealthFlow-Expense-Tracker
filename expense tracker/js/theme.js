const themeToggle =
    document.getElementById("themeToggle");

const body = document.body;



window.addEventListener("DOMContentLoaded", () => {

    const savedTheme =
        localStorage.getItem("theme") || "dark";

    body.setAttribute("data-theme", savedTheme);

    updateTheme(savedTheme);
});



if (themeToggle) {

    themeToggle.addEventListener("click", () => {

        let currentTheme =
            body.getAttribute("data-theme");

        let newTheme =
            currentTheme === "dark"
                ? "light"
                : "dark";

        body.setAttribute("data-theme", newTheme);

        localStorage.setItem("theme", newTheme);

        updateTheme(newTheme);
    });
}



function updateTheme(theme) {

    const sunIcon =
        document.querySelector(".sun-icon");

    const moonIcon =
        document.querySelector(".moon-icon");



    if (sunIcon && moonIcon) {

        if (theme === "dark") {

            sunIcon.style.display = "block";
            moonIcon.style.display = "none";

        } else {

            sunIcon.style.display = "none";
            moonIcon.style.display = "block";
        }
    }
}