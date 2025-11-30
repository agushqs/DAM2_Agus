import React, {useState, useEffect } from 'react';
import './App.css';

//Dar una lista de Episodios que al clickear en uno
//Aparezla la lista de personajes de ese episodio.

function App(){
    const [characters, setCharacters] = useState([]);
    const [selectedCharacter, setSelectedCharacter] = useState(null);
    const [episodes, setEpisodes] = useState([]);
    const [selectedEpisode,  setSelectedEpisode] = useState(null);
    const [searchTerm, setSearchTerm] = useState('');
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        fetchEpisodes();
    }, []);

    useEffect(()=> {
        fetchCharacters(selectedEpisode);
    }, [selectedEpisode]);

    const fetchEpisodes = async(name = '') => {
        setLoading(true);
        setError(null);
        try {
            const url = name
                ? `https://rickandmortyapi.com/api/episode/?name=${name}`
                : 'https://rickandmortyapi.com/api/episode';
                
            const response = await fetch(url);
            const data = await response.json();

            if(response.ok){
                setEpisodes(data.results || []);
            } else {
                setEpisodes([]);
                setError('No episodes found');
            }
        } catch (err) {
            setError('Failed to fetch episodes');
            setEpisodes([]);
        } finally {
            setLoading(false);
        }
    }

    const fetchCharacters = async(episode) => {
        setLoading(true);
        setError(null);
        try {
            const residentsUrl = episode.characters;
            const residentsArray = [];

            for(let i=0; i<residentsUrl.length; i++){
                const response = await fetch(residentsUrl[i]);
                const data = await response.json();
                residentsArray.push(data);
            }
            setCharacters(residentsArray);
        }
    }
}


