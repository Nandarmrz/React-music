import React from "react";
import Song from "../Song/Song";
import {LibraryContainer, LibraryTitle, EmptyMessage} from "./Library.styles";

const Library = ({songs = [], onRemove}) =>{
    return (
        <LibraryContainer>
            <LibraryTitle>Mi  biblioteca</LibraryTitle>

            {songs.length === 0 ? (
                <EmptyMessage>No hay lista de canciones</EmptyMessage>
            ) : (
                songs.map((song) => (
                <Song 
                key={song.id || song.idAlbum} 
                song={song} 
                onAdd={onRemove}
                isAdded= {true}
                />

                ))
            )}
        </LibraryContainer>
    );
};

export default Library;