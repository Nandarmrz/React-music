import React from "react";
import {SongCard, SongTitle, SongInfo, AddButton} from "./Song.styles";

const Song = ({song, onAdd, isAdded =false}) => {
    const artistName =song.strArtist || song.artist;
    return (
        <SongCard>
            <SongTitle>{song.title || song.strAlbum}</SongTitle>
            {artistName && (
            <SongInfo>Artista: {artistName}</SongInfo>
            )}
            {song.duration && (
                <SongInfo>Duración: {song.duration}</SongInfo>
            )}

            {onAdd && (
            <AddButton
                type="button"
                $added={isAdded}
                onClick={() => onAdd(song)}
            >
                {isAdded ? "Eliminar de mi biblioteca" 
                : "Agregar a mi biblioteca"}
            </AddButton>

            )}
        </SongCard>
    );
};

export default Song;