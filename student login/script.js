document.getElementById("loginForm").addEventListener("submit", function(event) {
    event.preventDefault();

    const userId = document.getElementById("userid").value;
    const password = document.getElementById("password").value;
    const message = document.getElementById("message");

    // correct credentials
    const correctUserId = "24ME1A42C9";
    const correctPassword = "24ME1A42C9";

    if (userId === "" || password === "") {
        message.style.color = "red";
        message.textContent = "Please fill in all fields.";
    }
    else if (userId === correctUserId && password === correctPassword) {
        message.style.color = "green";
        message.textContent = "Login successful! Redirecting...";

        // redirect after 1.5 seconds
        setTimeout(() => {
            window.location.href = "https://www.youtube.com/"; // your link
        }, 1500);
    }
    else {
        message.style.color = "red";
        message.textContent = "Invalid User ID or Password.";
    }
});
