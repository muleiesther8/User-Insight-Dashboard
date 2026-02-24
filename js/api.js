// js/api.js

export async function fetchUsers() {
  const url = "https://jsonplaceholder.typicode.com/users";
  try {
    const response = await fetch(url);

    if (!response.ok) {
      throw new Error("Network response was not ok");
    }

    const users = await response.json();
    return users;
  } catch (error) {
    throw new Error("Failed to fetch users: " + error.message);
  }
}