export default function SearchBar({ value, onChange }) {
  return (
    <div className="search-container">
      <span className="search-prompt">&gt;_</span>
      <input
        type="text"
        className="search-input"
        placeholder="buscar código o nombre..."
        value={value}
        onChange={(e) => onChange(e.target.value)}
        autoFocus
      />
    </div>
  );
}
