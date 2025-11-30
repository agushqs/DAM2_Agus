import React, { useEffect, useState } from 'react';
import './App.css';
import CharacterList from './components/CharacterList';
import CharacterDetail from './components/CharacterDetail';
import SearchBar from './components/SearchBar';

function App() {

  const [characters, setCharacters] = useState([]);
  const [selectedCharacter, setSelectedCharacter] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [episodes, setEpisodes] = useState([]);
  const [selectedEpisode, setSelectedEpisode] = useState(null);

  useEffect(() => {
    fetchCharacters();
  }, []);

  const fetchCharacters = async(name = '') => {
    setLoading(true);
    setError(null);
    setEpisodes([]);
    setSelectedEpisode(null);
    console.log("Fetching characters...");
    try {
      console.log("Name parameter:", name);
      const url = name
        ? `https://rickandmortyapi.com/api/character/?name=${name}`
        : 'https://rickandmortyapi.com/api/character/';

      const response = await fetch(url);

      const data = await response.json();


      if(response.ok){
        const results = data.results || [];
        setCharacters(results);
      } else {
        setCharacters([]);
        setError('No characters found');
      } 


    } catch (err) {
      setError('Error fetching characters');
      setCharacters([]);
    } finally {
      setLoading(false);
    }
  }

  const fecthEpisodes = async(selectedCharacter) => {
    setLoading(true);
    setError(null);
    try {
      const episodeUrls = selectedCharacter.episode;
      const episodePromise = episodeUrls.map(url => fetch(url).then(res => res.json()));
      const episodesData = await Promise.all(episodePromise);
      setEpisodes(episodesData);
    } catch (err) {
      setError('Error fetching episodes');
      setEpisodes([]);
    } finally {
      setLoading(false);
    }
  }
  


  const handleSearch = (resultado) => {
    setSearchTerm(resultado);
    fetchCharacters(resultado);
    setSelectedCharacter(null);
    setEpisodes([]);
  }

  const handleCloseDetail = () => {
    setSelectedCharacter(null);
    setEpisodes([]);
  }

  const onCharacterClick = (character) => {
    setSelectedCharacter(character);
    fecthEpisodes(character);
  }

  return(
    <div className="App">
      <header className="App-header">
        <h1>Rick y Morty app</h1>
        <SearchBar onSearch={handleSearch}/>
      </header>
      <main className="App-main">
        {loading && <p>Loading...</p>}

        {error && <p>{error}</p>}

        {!loading && !error && (
          <CharacterList
            characters={characters}
            onClickCharacter = {onCharacterClick}
          />
        )}

        {selectedCharacter && episodes && (
          <CharacterDetail 
          character={selectedCharacter}
          onClose={handleCloseDetail}
          episodes={episodes}
          />
        )}
      </main>
    </div>
  );
}

export default App;
