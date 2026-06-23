import React from "react";
import Song from "../Song/Song";
import "./style.css";

const SearchResults = ({ songs, onAddSong }) => {
    return (
        <div className = "search-results">
            <h2>Resultados de busqueda</h2>

            {songs.map((song)=> (
             <Song
                key={song.id}
                song={song}
                onAdd={onAddSong}
             />
            ))}
        </div>
    );
}

export default SearchResults;