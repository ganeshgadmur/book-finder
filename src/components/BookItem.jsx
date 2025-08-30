import React from "react";

function BookItem({ book }) {
  const { title, authors, imageLinks } = book.volumeInfo;

  return (
    <div className="book-item">
      <img
        src={imageLinks?.thumbnail || "https://via.placeholder.com/128x200"}
        alt={title}
      />
      <h3>{title}</h3>
      <p>{authors ? authors.join(", ") : "Unknown Author"}</p>
    </div>
  );
}

export default BookItem;
