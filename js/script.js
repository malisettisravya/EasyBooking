// ===== TIME SLOT SELECTION =====
let timeButtons = document.querySelectorAll(".time-slot");
let myTime = ""; // store selected time

timeButtons.forEach(function(button) {
    button.addEventListener("click", function() {
        // Remove "selected" from all buttons
        timeButtons.forEach(function(btn) {
            btn.classList.remove("selected");
        });

        // Add "selected" to clicked button
        button.classList.add("selected");

        // Store selected time
        myTime = button.innerText;
    });
});

// ===== FORM SUBMISSION =====
let f = document.getElementById("booking-form");

f.addEventListener("submit", function(e) {
    e.preventDefault(); // prevent default form submission

    // Get values from form
    let d = document.getElementById("appointment-date").value;
    let n = document.getElementById("name").value;
    let em = document.getElementById("email").value;
    let p = document.getElementById("phone").value;

    let err = document.getElementById("form-error");
    err.innerText = ""; // clear previous errors

    // Validation
    if (d === "" || myTime === "") {
        err.innerText = "Please select date and time!";
        return;
    }

    if (n === "" || em === "" || p === "") {
        err.innerText = "Please fill all boxes!";
        return;
    }

    if (!em.includes("@") || !em.includes(".")) {
        err.innerText = "Email is wrong!";
        return;
    }

    // Prepare booking object
    let booking = {
        date: d,
        time: myTime,
        name: n,
        email: em,
        phone: p
    };

    // Get old bookings from localStorage
    let oldBookings = localStorage.getItem("bookings");
    if (oldBookings) {
        oldBookings = JSON.parse(oldBookings);
    } else {
        oldBookings = [];
    }

    // Add new booking
    oldBookings.push(booking);
    localStorage.setItem("bookings", JSON.stringify(oldBookings));

    // Show booking summary
    showBooking();
});

// ===== SHOW BOOKING SUMMARY =====
function showBooking() {
    let savedData = localStorage.getItem("bookings");
    if (!savedData) return;

    let bookings = JSON.parse(savedData);

    // Get last booking
    let last = bookings[bookings.length - 1];

    document.getElementById("summary-date").innerText = "Date: " + last.date;
    document.getElementById("summary-time").innerText = "Time: " + last.time;
    document.getElementById("summary-name").innerText = "Name: " + last.name;
    document.getElementById("summary-email").innerText = "Email: " + last.email;
    document.getElementById("summary-phone").innerText = "Phone: " + last.phone;

    document.getElementById("booking-summary").style.display = "block";
    document.getElementById("booking-summary").classList.add("fade-in");
}

// ===== LOAD LAST BOOKING ON PAGE LOAD =====
document.addEventListener("DOMContentLoaded", showBooking);
