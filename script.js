// Log message when table loads
console.log("Styled HTML Table Loaded Successfully!");

// Highlight row on click
const rows = document.querySelectorAll("table tbody tr");

rows.forEach(row => {
  row.addEventListener("click", () => {
    // Remove highlight from other rows
    rows.forEach(r => r.style.backgroundColor = "");
    
    // Highlight the clicked row
    row.style.backgroundColor = "#d1e7dd"; // light green highlight
  });
});

