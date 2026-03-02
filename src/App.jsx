import './App.css';
import { useState, useEffect } from 'react';

function App() {
  const [book, setbook] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch("https://reimagined-space-waddle-4jwxqj5wv4973q9qv-5001.app.github.dev/books");

        if (!response.ok) {
          throw new Error(`HTTP error: Status ${response.status}`);
        }

        const result = await response.json();
        setbook(result.books);

      } catch (err) {
        console.log(err.message);
      }
    };

    fetchData();
  }, [])
  console.log(book);

  return (
    <div className="app-container">
      <h1 className="app-title">Welcome to Ebook</h1>
      <div className="books-grid">
        {book.map((b) => (
          <div key={b.id || b.title} className="book-card">
            <div className="book-image-container">
              <img src={b.image_url} alt={b.title} className="book-image" />
            </div>
            <div className="book-info">
              <h2 className="book-title">{b.title}</h2>
              <p className="book-author">by {b.author}</p>
              <p className="book-price">${b.price}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;