import { useState } from "react";

function AjouterFilm({ onAjouter }) {
    const [titre, setTitre] = useState("");
    const [realisateur, setRealisateur] = useState("");
    const [annee, setAnnee] = useState("");
    const [note, setNote] = useState("");
    const [genre, setGenre] = useState("");
    const [image, setImage] = useState("");

    function viderFormulaire() {
        setTitre("");
        setRealisateur("");
        setAnnee("");
        setNote("");
        setGenre("");
        setImage("");
    }

    function validerFormulaire(e) {
        e.preventDefault();

        onAjouter({
            titre: titre,
            realisateur: realisateur,
            annee: Number(annee),
            note: Number(note),
            genre: genre,
            image: image || "https://placehold.co/300x400?text=Film",
        });

        viderFormulaire();
    }

    return (
        <div className="row justify-content-center">
            <div className="col-lg-8">

                <h2 className="mb-4">Ajouter un film</h2>
                <form className="card card-body shadow-sm" onSubmit={validerFormulaire}>

                    <div className="mb-3">
                        <label className="form-label">Titre *</label>
                        <input
                            className="form-control"
                            name="titre"
                            value={titre}
                            onChange={(e) => setTitre(e.target.value)}
                            required
                        />
                    </div>
                    <div className="mb-3">
                        <label className="form-label">Réalisateur *</label>
                        <input
                            className="form-control"
                            name="realisateur"
                            value={realisateur}
                            onChange={(e) => setRealisateur(e.target.value)}
                            required
                        />
                    </div>
                    <div className="row">
                        <div className="col-md-6 mb-3">
                            <label className="form-label">Année *</label>
                            <input
                                type="number"
                                min="1888"
                                max="2100"
                                className="form-control"
                                name="annee"
                                value={annee}
                                onChange={(e) => setAnnee(e.target.value)}
                                required
                            />
                        </div>
                        <div className="col-md-6 mb-3">
                            <label className="form-label">Note sur 10 *</label>
                            <input
                                type="number"
                                min="0"
                                max="10"
                                step="0.5"
                                className="form-control"
                                name="note"
                                value={note}
                                onChange={(e) => setNote(e.target.value)}
                                required
                            />
                        </div>
                    </div>
                    <div className="mb-3">
                        <label className="form-label">Genre *</label>
                        <select
                            className="form-select"
                            name="genre"
                            value={genre}
                            onChange={(e) => setGenre(e.target.value)}
                            required
                        >
                            <option value="">Choisir un genre</option>
                            <option>Action</option>
                            <option>Comédie</option>
                            <option>Drame</option>
                            <option>Romance</option>
                            <option>Science-fiction</option>
                            <option>Thriller</option>
                            <option>Animation</option>
                        </select>
                    </div>
                    <div className="mb-4">
                        <label className="form-label">URL de l'affiche (facultatif)</label>
                        <input
                            type="url"
                            className="form-control"
                            name="image"
                            placeholder="https://..."
                            value={image}
                            onChange={(e) => setImage(e.target.value)}
                        />
                    </div>
                    <div className="d-flex gap-2">
                        <button className="btn btn-primary" type="submit">Enregistrer</button>
                        <button className="btn btn-secondary" type="button" onClick={viderFormulaire}>
                            Réinitialiser
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
export default AjouterFilm;
