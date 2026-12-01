/* guarda os estados principais (books, selectedBook, loading, error) e coordena a chamada à API e a renderização condicional. */
import { useState } from "react";
import BookList from "./components/BookList";
import BookDetailsCard from "./components/BookDetailsCard";
import "./App.css";

const API_URL = "https://potterapi-fedeperin.vercel.app/pt/books";

export default function App() {
  const [books, setBooks] = useState([]);
  const [selectedBook, setSelectedBook] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleFetchBooks() {
    setLoading(true);
    setError("");
    setSelectedBook(null);

    try {
      const response = await fetch(API_URL);

      if (!response.ok) {
        throw new Error(`Erro HTTP: ${response.status}`);
      }

      const data = await response.json();
      setBooks(Array.isArray(data) ? data : []);
    } catch {
      setError(
        "Não foi possível buscar os livros. Verifique sua conexão e tente novamente."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="container">
      <header className="header">
        <h1>Catálogo de Livros — Harry Potter</h1>
        <button
          type="button"
          className="search-button"
          onClick={handleFetchBooks}
          disabled={loading}
        >
          Buscar Livros
        </button>
      </header>

      {loading && <p className="status-message">Buscando livros...</p>}

      {error && (
        <div className="error-box" role="alert">
          <p>{error}</p>
          <button type="button" onClick={handleFetchBooks}>
            Tentar novamente
          </button>
        </div>
      )}

      {!loading && !error && books.length > 0 && (
        <section className="content-grid">
          <BookList books={books} onSelectBook={setSelectedBook} />
          <BookDetailsCard
            book={selectedBook}
            onClose={() => setSelectedBook(null)}
          />
        </section>
      )}
    </main>
  );
}
