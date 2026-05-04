const categoryColor = (code) => {
  if (code < 200) return "neon-blue";
  if (code < 300) return "neon-green";
  if (code < 400) return "neon-yellow";
  if (code < 500) return "neon-pink";
  return "neon-red";
};

export default function ErrorCard({ error }) {
  const colorClass = categoryColor(error.code);

  return (
    <div className={`error-card ${colorClass}`}>
      <div className="card-image-wrapper">
        {error.image ? (
          <img src={`/images/${error.image}`} alt={`HTTP ${error.code}`} className="card-image" />
        ) : (
          <div className="card-image-placeholder">
            <span>NO_IMG</span>
          </div>
        )}
      </div>
      <div className="card-body">
        <span className={`error-code ${colorClass}`}>{error.code}</span>
        <h2 className="error-name">{error.name}</h2>
        <p className="error-desc">{error.description}</p>
      </div>
    </div>
  );
}
