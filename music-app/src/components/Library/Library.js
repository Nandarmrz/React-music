import React from "react";
import Song from "../Song/Song";
import "./style.css";

const Library = ({songs}) =>{
    return (
        <div className = "Library">
            <h2>Mi  biblioteca</h2>

            {songs.length === 0 ? (
                <p>No hay lista de canciones</p>

            ) : (
                songs.map((song) => (
                <Song 
                key={song.id} 
                song={song} 
                />

                ))
            )}
        </div>
    );
}

export default Library;