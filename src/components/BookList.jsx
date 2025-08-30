import React from "react";
import BookItem from "./BookItem";

function BookList({ books }) {
  if (books.length === 0) {
    return <p>No books found. Try searching for something else.</p>;
  }

  return (
    <div className="book-list">
      {books.map((book) => (
        <BookItem key={book.id} book={book} />
      ))}
    </div>
  );
}

export default BookList;
