// script.js - simple interactivity

// Highlight the reward when button clicked (on About page)
document.addEventListener('DOMContentLoaded', () => {
  const button = document.getElementById('highlight-reward');
  if(button) {
    button.addEventListener('click', () => {
      // Find the reward element on index.html or show an alert
      alert("The reward for Jennifer Henry is ₦500,000!");
    });
  }
});