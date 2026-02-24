// js/render.js

// Show "Loading..." message
export function showLoading(statusElement) {
  statusElement.textContent = "Loading...";
  statusElement.style.color = "blue";
}

// Clear status message (remove loading/error)
export function clearStatus(statusElement) {
  statusElement.textContent = "";
}

// Show error message visibly
export function showError(statusElement, message) {
  statusElement.textContent = message;
  statusElement.style.color = "red";
}

// Render user cards
export function renderUsers(users) {
  const container = document.getElementById("user-container");
  container.innerHTML = ""; // clear previous content

  users.forEach(user => {
    const card = document.createElement("div");
    card.classList.add("user-card");

    card.innerHTML = `
      <h3>${user.name}</h3>
      <p>Email: ${user.email}</p>
      <p>Company: ${user.company.name}</p>
      <p>City: ${user.address.city}</p>
    `;

    container.appendChild(card);
  });
}