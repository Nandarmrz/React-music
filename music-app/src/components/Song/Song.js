import React from "react";
import "./style.css";

const Song = ({song, onAdd}) => {
    return (
        <div className="song-card">
            <h3>{song.title}</h3>
            <p>Artista: {song.artist}</p>
            <p>Duracion:{song.duration}</p>

            {onAdd && (
                <button onClick={() => onAdd(song)}>
                    Agregar a mi biblioteca
                </button>
            )}
        </div>
    );
};

export default Song;