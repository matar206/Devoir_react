function FilmCard({ film }) {
  return (
    <article className="card h-100 border-0 shadow-sm">
      <img
        src={film.image}
        alt={`Affiche du film ${film.titre}`}
        className="card-img-top film-affiche"
      />

      <div className="card-body">
        <h5 className="card-title fw-bold mb-1">{film.titre}</h5>
        <p className="text-secondary small mb-1">{film.realisateur}</p>
        <p className="small mb-1">{film.annee} · {film.genre}</p>
        <p className="small mb-0">
          <i className="bi bi-star-fill text-warning"></i> {film.note}/10
        </p>
      </div>
    </article>
  );
}
export default FilmCard;
