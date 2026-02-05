document.addEventListener("DOMContentLoaded", () => {
  filterReports("Weekly"); // Load weekly by default
  loadFeedbackHistory();
});

function filterReports(type) {
  const rawData = localStorage.getItem("supermarketReports");
  const reports = rawData ? JSON.parse(rawData) : [];
  const container = document.getElementById("textDataContainer");

  // Update tabs UI
  document
    .getElementById("tabWeekly")
    .classList.toggle("active", type === "Weekly");
  document
    .getElementById("tabMonthly")
    .classList.toggle("active", type === "Monthly");

  const filtered = reports.filter((r) => r.type === type).reverse();

  if (filtered.length === 0) {
    container.innerHTML = `<p class="empty-msg">No ${type} reports found.</p>`;
    return;
  }

  container.innerHTML = ""; // Clear previous

  filtered.forEach((report) => {
    const card = document.createElement("div");
    card.className = "summary-card";

    // Build Product List Text
    let productHtml = report.products
      .map(
        (p) => `
            <div class="product-row">
                <span>${p.name}</span>
                <strong>${p.quantity} Units</strong>
            </div>
        `
      )
      .join("");

    card.innerHTML = `
            <div class="report-header-info">
                <h3>${report.type} Report - ${report.date}</h3>
                <span class="badge bg-purple">ID: ${report.id
                  .toString()
                  .slice(-4)}</span>
            </div>

            <div class="data-grid">
                <div class="data-item bg-blue">
                    <p>Total Sold</p>
                    <span>${report.sold}</span>
                </div>
                <div class="data-item bg-green">
                    <p>Top Product</p>
                    <span style="font-size: 1.1rem">${report.topProduct}</span>
                </div>
                <div class="data-item bg-orange">
                    <p>Average Store Capacity</p>
                    <span>${report.capacity}%</span>
                </div>
            </div>

            <div class="detail-list">
                <h4><i class="fas fa-list"></i> Detailed Product Sales</h4>
                ${productHtml || "<p>No product details provided.</p>"}
            </div>

            <div class="comment-box">
                <p><strong><i class="fas fa-smile text-green"></i> Successes:</strong> ${
                  report.goodThings || "None listed"
                }</p>
                <p><strong><i class="fas fa-exclamation-triangle text-orange"></i> Challenges:</strong> ${
                  report.challenges || "None listed"
                }</p>
            </div>
        `;
    container.appendChild(card);
  });
}

// --- Manager Feedback Logic (Sending to Admin) ---
function sendFeedback() {
  const msg = document.getElementById("managerMessage").value;
  if (!msg) return alert("Please type a message!");

  const newFeedback = {
    date: new Date().toLocaleDateString(),
    text: msg,
  };

  let history = JSON.parse(localStorage.getItem("managerFeedback")) || [];
  history.push(newFeedback);
  localStorage.setItem("managerFeedback", JSON.stringify(history));

  document.getElementById("managerMessage").value = "";
  loadFeedbackHistory();
  alert("Guidance sent to Admin Gada!");
}

function loadFeedbackHistory() {
  const historyBox = document.getElementById("sentHistory");
  const history = JSON.parse(localStorage.getItem("managerFeedback")) || [];
  historyBox.innerHTML = history
    .reverse()
    .map(
      (h) => `
        <div class="hist-item">
            <small>${h.date}</small>
            <p>${h.text}</p>
        </div>
    `
    )
    .join("");
}
