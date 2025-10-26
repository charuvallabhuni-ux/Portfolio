// script.js

// 1️⃣ Show welcome message in the console when the page loads
window.onload = function () {
  console.log("👋 Welcome to Charu's Portfolio!");
  // Optional: show an alert to users
  // alert("Welcome to Charu's Portfolio!");
};

// 2️⃣ Create and display a scroll-to-top button
const scrollBtn = document.createElement("button");
scrollBtn.innerText = "⬆ Top";
scrollBtn.id = "scrollToTopBtn";

// Style the button dynamically
scrollBtn.style.position = "fixed";
scrollBtn.style.bottom = "30px";
scrollBtn.style.right = "30px";
scrollBtn.style.padding = "10px 15px";
scrollBtn.style.borderRadius = "5px";
scrollBtn.style.border = "none";
scrollBtn.style.background = "#308291";
scrollBtn.style.color = "white";
scrollBtn.style.cursor = "pointer";
scrollBtn.style.display = "none";
scrollBtn.style.zIndex = "1000";
scrollBtn.style.boxShadow = "0 2px 6px rgba(0, 0, 0, 0.3)";

// Scroll to top when clicked
scrollBtn.onclick = function () {
  window.scrollTo({ top: 0, behavior: "smooth" });
};

// Add button to the page
document.body.appendChild(scrollBtn);

// Show/hide the button when scrolling
window.onscroll = function () {
  scrollBtn.style.display = window.scrollY > 300 ? "block" : "none";
};

// 3️⃣ Automatically update the year in the footer
document.addEventListener("DOMContentLoaded", function () {
  const footer = document.querySelector("footer p");
  const year = new Date().getFullYear();
  footer.innerHTML = `© ${year} Charu Vallabhuni`;
});

// 4️⃣ Example: Fetch data from backend GET endpoint (optional for Node/Express setup)
fetch('/api/greeting')
  .then(response => response.json())
  .then(data => {
    console.log("Message from backend:", data.message);
    const msgDiv = document.getElementById('message');
    if (msgDiv) msgDiv.textContent = data.message;
  })
  .catch(err => console.error("Error fetching greeting:", err));

// 5️⃣ Example: Send data to backend POST endpoint
function sendData() {
  fetch('/api/data', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name: 'Charu', age: 25 }),
  })
  .then(response => response.json())
  .then(data => console.log("POST response:", data.status))
  .catch(err => console.error("Error sending data:", err));
}
