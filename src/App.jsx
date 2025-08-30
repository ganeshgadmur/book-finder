import React, { useState } from "react";
import SearchBar from "./components/SearchBar";
import BookList from "./components/BookList";
import { fetchBooks } from "./services/api";
import "./App.css";

function App() {
  const [books, setBooks] = useState([]);

  const handleSearch = async (query) => {
    const results = await fetchBooks(query);
    setBooks(results);
  };

  return (
    <div className="app">
      <h1>📚 Book Finder</h1>
      <SearchBar onSearch={handleSearch} />
      <BookList books={books} />
    </div>
  );
}

export default App;

   