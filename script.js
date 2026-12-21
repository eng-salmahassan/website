
// Toast Message
function showMessage(message) {

    let toast = document.getElementById("toastMessage");

    toast.textContent = message;
    toast.classList.add("show");

    clearTimeout(window.toastTimer);

    window.toastTimer = setTimeout(function() {
        toast.classList.remove("show");
    }, 2500);

}


// Shopping Cart
let cartCount = 0;

let cartBtn = document.getElementById("cartBtn");

cartBtn.addEventListener("click", function() {

    if (cartCount === 0) {
        showMessage("Your shopping cart is empty!");
    } else {
        showMessage("You have " + cartCount + " selected items!");
    }

});


// Card Buttons
let cardButtons = document.querySelectorAll(".card-button");

cardButtons.forEach(function(button, index) {

    button.addEventListener("click", function() {

        if (button.classList.contains("btn-success")) {

            button.classList.remove("btn-success");
            button.classList.add("btn-primary");

            button.textContent = "BUTTON";

            cartCount--;

            showMessage("Card " + (index + 1) + " removed!");

        } else {

            button.classList.remove("btn-primary");
            button.classList.add("btn-success");

            button.textContent = "SELECTED";

            cartCount++;

            showMessage("Card " + (index + 1) + " selected!");

        }

        document.getElementById("cartCount").textContent = cartCount;

    });

});


// Notifications
let notificationBtn = document.getElementById("notificationBtn");

notificationBtn.addEventListener("click", function() {

    let notification = document.getElementById("notificationCount");

    if (notification.style.display !== "none") {

        notification.style.display = "none";

        showMessage("You have no new notifications!");

    } else {

        notification.style.display = "inline";

        showMessage("You have 1 new notification!");

    }

});


// Profile
let profileBtn = document.getElementById("profileBtn");

profileBtn.addEventListener("click", function() {

    showMessage("Welcome to your profile!");

});


// Mobile Navbar
let navLinks = document.querySelectorAll(".nav-link");

navLinks.forEach(function(link) {

    link.addEventListener("click", function() {

        let navbar = document.getElementById("mainNavbar");

        if (navbar.classList.contains("show")) {

            bootstrap.Collapse.getOrCreateInstance(navbar).hide();

        }

    });

});
