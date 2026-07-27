document.getElementById("contactForm").addEventListener("submit", function (event) {

    event.preventDefault();

    let fullname = document.getElementById("fullname").value.trim();
    let email = document.getElementById("email").value.trim();
    let country = document.getElementById("country").value.trim();
    let comments = document.getElementById("comments").value.trim();

    if (fullname === "" || email === "" || country === "" || comments === "") {
        alert("Please fill in all fields.");
        return;
    }

    if (!email.includes("@")) {
        alert("Please enter a valid email address.");
        return;
    }

    alert("Form submitted successfully!");

    document.getElementById("contactForm").reset();

});