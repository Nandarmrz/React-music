import React from "react";
/*import Song from "../Song/Song";*/
import {Link} from "react-router-dom";
import "./style.css";

const SearchResults = ({songs}) => {
    return (
        <div className="search-results">
            <h2>Resultados de busqueda</h2>

            {songs.map((album) => (
               <div key={album.idAlbum} className="song-card">
                <h3>{album.strAlbum}</h3>
                <p>Artista: {album.strArtist}</p>
                <p>Año: {album.intYearReleased}</p>
                <Link to={`/song/${album.idAlbum}`}>
                Ver detalles
                </Link> 
        </div>

            ))}
        </div>
    );
};

export default SearchResults;