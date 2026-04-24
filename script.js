document.getElementById("feedbackForm").addEventListener("submit", function(e) {
    e.preventDefault();

    document.getElementById("message").textContent = "Thank you for your feedback!";
});