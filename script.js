// AUTO FILL DOCTOR NAME AND SET MIN DATE
window.onload = function () {
    let params = new URLSearchParams(window.location.search);
    let doctor = params.get("doctor");

    if (doctor) {
        document.getElementById("doctorName").value = doctor;
    }

    // Set minimum date to today
    let today = new Date().toISOString().split('T')[0];
    document.getElementById("date").setAttribute('min', today);
};

// BOOK APPOINTMENT
function bookAppointment(e) {
    e.preventDefault();

    let doctor = document.getElementById("doctorName").value;
    let name = document.getElementById("userName").value;
    let symptoms = document.getElementById("symptoms").value;
    let date = document.getElementById("date").value;
    let timeSlot = document.getElementById("timeSlot").value;

    // Validate date is not in the past
    let selectedDate = new Date(date);
    let today = new Date();
    today.setHours(0, 0, 0, 0);

    if (selectedDate < today) {
        document.getElementById("message").innerText = "❌ Please select a future date.";
        return;
    }

    // Create appointment object
    let appointment = {
        id: Date.now(),
        doctor: doctor,
        patientName: name,
        symptoms: symptoms,
        date: date,
        time: timeSlot,
        status: "confirmed",
        bookedAt: new Date().toISOString()
    };

    // Save to localStorage
    let appointments = JSON.parse(localStorage.getItem('appointments') || '[]');
    appointments.push(appointment);
    localStorage.setItem('appointments', JSON.stringify(appointments));

    // Show success message
    document.getElementById("message").innerHTML =
        "✅ Appointment Confirmed!\n\n" +
        "Doctor: " + doctor + "\n" +
        "Patient: " + name + "\n" +
        "Date: " + date + "\n" +
        "Time: " + timeSlot + "\n\n" +
        "<a href='appointments.html' class='btn'>View My Appointments</a>";

    // Clear form
    document.getElementById("userName").value = "";
    document.getElementById("symptoms").value = "";
    document.getElementById("date").value = "";
    document.getElementById("timeSlot").value = "";
}