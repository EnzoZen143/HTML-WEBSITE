
/* =========================================
   1. UPDATE THE FOOTER YEAR
========================================= */

// Find the year element in the HTML
const yearElement = document.getElementById("current-year");

// Get the current year automatically
const currentYear = new Date().getFullYear();

// Display the year in the footer
yearElement.textContent = currentYear;
