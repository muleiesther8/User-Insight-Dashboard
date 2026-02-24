import { renderUsers } from "./render.js";

export function setupSearch(searchInput, users) {
  const clearBtn = document.getElementById("clear-search");

  // Filter users as you type
  searchInput.addEventListener("input", () => {
    const query = searchInput.value.toLowerCase();
    const filtered = users.filter(user =>
      user.name.toLowerCase().includes(query)
    );
    renderUsers(filtered);

    // Show clear button only if there's text
    clearBtn.style.display = query ? "block" : "none";
  });

  // Clear button resets search
  clearBtn.addEventListener("click", () => {
    searchInput.value = "";
    renderUsers(users); // reset to full list
    clearBtn.style.display = "none"; // hide button again
  });
}