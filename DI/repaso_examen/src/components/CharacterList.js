import CharacterCard from "./CharacterCard";
import React from "react";

function CharacterList({characters, onClickCharacter}){
    if (!characters || characters.length === 0){
        return <div>No characters found</div>
    }
    
    return (
        <div>
            <h1>Character List</h1>
            {characters.map((character) => (
                <CharacterCard
                    key={character.id}
                    character={character}
                    onClick={() => onClickCharacter(character)}
                />
            ))}
        </div>
    );
}

export default CharacterList;