import { useState } from 'react';
import { Routes, Route } from 'react-router-dom';

import filmsInitiaux from './data/films.js';
import Accueil from './Components/Pages/Accueil.jsx';
import Films from './Components/Pages/Film.jsx';
import Ajouter from './Components/Pages/AjouterFilm.jsx';
import Favoris from './Components/Pages/Favoris.jsx';

import Navbar from './Components/Navbar.jsx';

function App() {
  const [films, setFilms] = useState(filmsInitiaux);

  function ajouterFilm(nouveauFilm) {
    setFilms([...films, { ...nouveauFilm, id: Date.now() }]);
  }

  return (
    <>
      <Navbar />

      <div className="container mt-4">
        <Routes>
          <Route path="/" element={<Accueil nombreFilms={films.length} />} />
          <Route path="/films" element={<Films films={films} />} />
          <Route path="/ajouter" element={<Ajouter onAjouter={ajouterFilm} />} />
          <Route path="/favoris" element={<Favoris />} />
        </Routes>
      </div>
    </>
  );
}

export default App;
