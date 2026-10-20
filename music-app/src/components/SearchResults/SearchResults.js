import React from "react";
import {Link} from "react-router-dom";
import Song from "../Song/Song";
import {ResultsContainer, DetailLink} from "./Results.styles";

const SearchResults = ({songs =[], library = [], onAdd}) => {
    return (
        <section>
            <h2>Resultados de busqueda</h2>

            <ResultsContainer>
                {songs.map((album)=>{
                    const isAdded = library.some (
                        (item) => item.idAlbum === album.idAlbum
                    );

                    return(
                        <div key={album.idAlbum}>
                            <Song
                            song ={album}
                            isAdded={isAdded}
                            onAdd={onAdd}
                            />

                            <DetailLink
                            as={Link}
                            to={`/song/${album.idAlbum}`}
                            >
                                Ver detalles
                            </DetailLink>
                        </div>
                    );
                })}
            </ResultsContainer>
        </section>
    );
};
           
export default SearchResults;