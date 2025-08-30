// api.js - Handles API calls

const API_URL = "https://www.googleapis.com/books/v1/volumes?q=";

export async function fetchBooks(query) {
  try {
    const response = await fetch(`${API_URL}${query}`);
    if (!response.ok) {
      throw new Error("Failed to fetch books");
    }
    const data = await response.json();
    return data.items || [];
  } catch (error) {
    console.error("API Error:", error);
    return [];
  }
}
