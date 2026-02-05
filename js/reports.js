document.addEventListener("DOMContentLoaded", function () {
  document.getElementById("reportDate").valueAsDate = new Date();

  addProductRow();

  // Load any feedback from the manager
  loadFeedback();
});

// --- Function to Add a Row to the Product Table ---
function addProductRow() {
  const tableBody = document.querySelector("#productTable tbody");
  const newRow = document.createElement("tr");

  newRow.innerHTML = `
        <td><input type="text" placeholder="e.g. Milk 1L" class="prod-name" required></td>
        <td><input type="number" placeholder="e.g. 50" class="prod-qty" required></td>
        <td><button type="button" class="remove-btn" onclick="this.parentElement.parentElement.remove()">×</button></td>
    `;

  tableBody.appendChild(newRow);
}

// --- Function to Load Feedback from Manager ---
function loadFeedback() {
  const feedbackList = document.getElementById("feedbackList");
  // We assume the Manager saves feedback in 'managerFeedback' key in LocalStorage
  const allFeedback = JSON.parse(localStorage.getItem("managerFeedback")) || [];

  if (allFeedback.length > 0) {
    feedbackList.innerHTML = ""; // Clear default message
    // Show newest feedback first
    allFeedback.reverse().forEach((msg) => {
      const item = document.createElement("div");
      item.className = "feedback-item";
      item.innerHTML = `
                <small>${msg.date}</small>
                <p><strong>Manager says:</strong> "${msg.text}"</p>
            `;
      feedbackList.appendChild(item);
    });
  }
}

// --- Main Form Submission Logic ---
const reportForm = document.getElementById("reportForm");

reportForm.addEventListener("submit", function (event) {
  event.preventDefault();

  // 1. Collect Basic Data
  const basicData = {
    id: Date.now(),
    type: document.getElementById("reportType").value,
    date: document.getElementById("reportDate").value,
    capacity: document.getElementById("storeCapacity").value,
    topProduct: document.getElementById("topProduct").value,
    goodThings: document.getElementById("goodThings").value,
    challenges: document.getElementById("challenges").value,
    products: [], // Array to hold table data
  };

  // 2. Collect Data from the Product Table
  const rows = document.querySelectorAll("#productTable tbody tr");
  let totalSold = 0;

  rows.forEach((row) => {
    const name = row.querySelector(".prod-name").value;
    const qty = parseInt(row.querySelector(".prod-qty").value) || 0;

    if (name && qty > 0) {
      basicData.products.push({ name: name, quantity: qty });
      totalSold += qty;
    }
  });

 
  basicData.sold = totalSold;

  let reports = JSON.parse(localStorage.getItem("supermarketReports")) || [];
  reports.push(basicData);
  localStorage.setItem("supermarketReports", JSON.stringify(reports));

  //  Reset & Feedback
  alert("✅ Report & Product List Sent Successfully!");
  reportForm.reset();
  document.querySelector("#productTable tbody").innerHTML = ""; // Clear table
  addProductRow(); // Add back one empty row
});

function resetSystem() {
  if (
    confirm(
      "⚠️ ARE YOU SURE? This will delete ALL reports, feedback, and charts. This cannot be undone."
    )
  ) {
    localStorage.clear(); // Wipes the browser memory
    alert("System Reset Complete.");
    location.reload(); // Refreshes the page
  }
}
function addCapacityRow() {
  const tableBody = document.querySelector("#capacityTable tbody");
  const newRow = document.createElement("tr");
  newRow.innerHTML = `
        <td><input type="text" placeholder="e.g. Dairy" class="cap-name" required></td>
        <td><input type="number" placeholder="Units" class="cap-units" required></td>
        <td><input type="number" placeholder="%" class="cap-perc" required></td>
        <td><button type="button" class="remove-btn" onclick="this.parentElement.parentElement.remove()">×</button></td>
    `;
  tableBody.appendChild(newRow);
}
