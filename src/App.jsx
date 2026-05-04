import { useState, useMemo } from "react";
import SearchBar from "./components/SearchBar";
import ErrorCard from "./components/ErrorCard";
import { httpErrors } from "./data/httpErrors";
import "./App.css";

export default function App() {
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return httpErrors;
    return httpErrors.filter(
      (e) =>
        String(e.code).includes(q) ||
        e.name.toLowerCase().includes(q) ||
        e.description.toLowerCase().includes(q)
    );
  }, [query]);

  return (
    <div className="app">
      <div className="scanlines" />
      <header className="header">
        <h1 className="title">
          <span className="title-http">HTTP</span>
          <span className="title-errors">.ERRORS</span>
        </h1>
        <p className="subtitle">// anime edition</p>
        <SearchBar value={query} onChange={setQuery} />
      </header>

      <main className="grid">
        {filtered.length > 0 ? (
          filtered.map((error) => <ErrorCard key={error.code} error={error} />)
        ) : (
          <p className="no-results">{"// error_not_found: " + query}</p>
        )}
      </main>

      <footer className="footer">
        <span>{"</ HTTP_ANIME_ERRORS >"}</span>
      </footer>
    </div>
  );
}
