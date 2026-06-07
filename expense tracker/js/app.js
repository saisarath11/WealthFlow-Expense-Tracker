// Mobile Navbar Toggle

const hamburger =
    document.getElementById("hamburger");

const navLinks =
    document.getElementById("navLinks");

if (hamburger) {

    hamburger.addEventListener("click", () => {

        navLinks.classList.toggle("show");

        hamburger.classList.toggle("active");
    });
}



// Sticky Navbar Shadow

const navbar =
    document.getElementById("navbar");

window.addEventListener("scroll", () => {

    if (window.scrollY > 20) {

        navbar.classList.add("scrolled");

    } else {

        navbar.classList.remove("scrolled");
    }
});



// Dashboard Date

const dashboardDate =
    document.getElementById("dashboard-date");

if (dashboardDate) {

    const today = new Date();

    const options = {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric"
    };

    dashboardDate.innerText =
        today.toLocaleDateString("en-IN", options);
}



// Toast Notification

function showToast(message, type = "success") {

    const toastContainer =
        document.getElementById("toast-container");

    if (!toastContainer) return;

    const toast = document.createElement("div");

    toast.classList.add("toast");

    toast.classList.add(type);

    toast.innerText = message;

    toastContainer.appendChild(toast);

    setTimeout(() => {

        toast.classList.add("show");

    }, 100);

    setTimeout(() => {

        toast.classList.remove("show");

        setTimeout(() => {

            toast.remove();

        }, 300);

    }, 3000);
}



// Animate Summary Cards

const animatedCards =
    document.querySelectorAll(".animated-card");

const observer = new IntersectionObserver(entries => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add("animate");

        }
    });

}, {
    threshold: 0.2
});

animatedCards.forEach(card => {

    observer.observe(card);
});



// Smooth Scroll

document.querySelectorAll('a[href^="#"]')
    .forEach(anchor => {

        anchor.addEventListener("click", function (e) {

            e.preventDefault();

            const target =
                document.querySelector(this.getAttribute("href"));

            if (target) {

                target.scrollIntoView({
                    behavior: "smooth"
                });
            }
        });
    });