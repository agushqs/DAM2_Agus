import React from "react";

function CharacterCard({character, onClick}){
    return (
        <div onClick={onClick} style={{border: '1px solid black', margin: '10px', padding: '10px', cursor: 'pointer'}}>
            <img
                src={character.image}
                alt={character.name}
            />
            <div>
                <h2>{character.name}</h2>
                <p>{character.species}</p>
            </div>
        </div>
    );
}

export default CharacterCard;