import React from "react";
import EpisodeCard from "./EpisodeCard";

function CharacterEpisodeList({episodes}){
    return(
        <div>
            <h3>Episodes: </h3>
            {episodes.map((episode) => (
                <EpisodeCard 
                    key={episode.id}
                    episode={episode}
                />
            ))}
        </div>
    );
}

export default CharacterEpisodeList;