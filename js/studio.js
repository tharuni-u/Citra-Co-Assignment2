
// Booking date validation
const dateInput = document.getElementById("visitDate");

const today = new Date();
const localToday = new Date(
    today.getTime() - today.getTimezoneOffset() * 60000
).toISOString().split("T")[0];

dateInput.min = localToday;

// Booking form
document.getElementById("bookingForm").addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("visitorName").value.trim();
    const email = document.getElementById("visitorEmail").value.trim();
    const date = dateInput.value;
    const guests = document.getElementById("guestCount").value;
    const time = document.getElementById("visitTime").value;

    const message = document.getElementById("bookingMessage");

    if (!name || !email || !date) {
        message.textContent = "Please complete all fields.";
        return;
    }

    const selectedDate = new Date(date + "T00:00:00").getDay();

    if (selectedDate === 0 || selectedDate === 1 ||
        selectedDate === 2 || selectedDate === 3) {
        message.textContent = "Please select Thursday to Sunday.";
        return;
    }

    const booking = {
        name,
        email,
        date,
        guests,
        time
    };

    let bookings = JSON.parse(
        localStorage.getItem("citraBookings")
    ) || [];

    bookings.push(booking);

    localStorage.setItem(
        "citraBookings",
        JSON.stringify(bookings)
    );

    message.textContent =
        "Thank you " + name + "! Your booking details have been saved.";

    this.reset();
    dateInput.min = localToday;
});
