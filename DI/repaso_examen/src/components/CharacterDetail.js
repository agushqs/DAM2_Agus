import React from "react";
import CharacterEpisodeList from "./CharacterEpisodeList";

function CharacterDetail({character, onClose, episodes}){
    return (
        <div onClick={onClose}>
            <img
                src={character.image}
                alt={character.name}
            />
            <div>
                <h2>{character.name}</h2>
                <p>{character.species}</p>
                <p>{character.status}</p>
                <p>{character.gender}</p>
                {character.origin.name && (
                    <p>{character.origin.name}</p>
                )}
            </div>
            <div>
                <CharacterEpisodeList 
                    episodes={episodes}
                    />
            </div>
        </div>
    );
}

export default CharacterDetail;