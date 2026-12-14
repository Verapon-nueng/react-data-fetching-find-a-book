import "./App.css";
import { useState, useEffect } from "react";
import axios from "axios";

function App() {
  const [query, setQuery] = useState("");
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(false);

  const getBooks = async () => {
    try {
      setLoading(true);
      const response = await axios.get(
        `https://openlibrary.org/search.json?q=${query}&limit=10`,
      );
      setBooks(response.data.docs || []);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (query === "") {
      setBooks([]);
      return;
    }

    const timerId = setTimeout(() => {
      getBooks();
    }, 500);

    return () => clearTimeout(timerId);
  }, [query]);

  return (
    <div className="App">
      <h1 className="title">Find a Book</h1>
      <input
        type="text"
        value={query}
        placeholder="Enter a book name"
        onChange={(e) => setQuery(e.target.value)}
      />
      {loading && <p>กำลังโหลด...</p>}
      <ul>
        {books.map((book) => (
          <li key={book.key}>{book.title}</li>
        ))}
      </ul>
    </div>
  );
}
export default App;
