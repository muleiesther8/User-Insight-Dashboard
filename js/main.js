// js/main.js

import { fetchUsers } from "./api.js";
import { renderUsers, showError, showLoading, clearStatus } from "./render.js";
import { setupSearch } from "./search.js";

async function init() {
  const statusElement = document.getElementById("status");
  const searchInput = document.getElementById("search");

  // Show loading state
  showLoading(statusElement);
  searchInput.disabled = true;

  try {
    // Fetch users
    const users = await fetchUsers();

    // Add artificial delay here (e.g., 2 seconds)
  await new Promise(resolve => setTimeout(resolve, 2000));

   // Clear loading message
    clearStatus(statusElement);

    // Render user cards
    renderUsers(users);

    // Enable search and connect filtering
    setupSearch(searchInput, users);
    searchInput.disabled = false;
  } catch (error) {
    // Show error message visibly on the page
    showError(statusElement, error.message);
  }
}

// Run initialization when page loads
document.addEventListener("DOMContentLoaded", init);