import React, {useState} from "react";
import Header from "../components/Header/Header";
import SearchBar from "../components/SearchBar/SearchBar";
import SearchResults from "../components/SearchResults/SearchResults";
import Library from "../components/Library/Library";
import useFetch from "../hooks/useFetch";


const Home = () => {
    const [artist, setArtist] = useState ("");
    const [library, setLibrary] = useState([]);

    const url = `https://www.theaudiodb.com/api/v1/json/123/searchalbum.php?s=${encodeURIComponent(artist)}`;
    const {
        data,
        loading,
        error,
        refetch
    } = useFetch(url);

    const addOrRemoveSong=(song)=> {
        const songId= song.id || song.idAlbum;

        const alreadyAdded = library.some(
            (item) => (item.id || item.idAlbum) === songId
        );

    if (alreadyAdded) {
        setLibrary ((current)=> 
        current.filter(
            (item)=>(item.id || item.idAlbum) !== songId 
        )
    );
    } else {
        setLibrary ((current)=> [...current, song]);
    }
};

    return (
        <div>
            <Header/>

            <SearchBar onSearch={setArtist}/>
            {loading && artist && <p>Loading...</p>}
            {error && (
                <div>
                    <p>Hubo un error al cargar los resultados</p>
                    <button type="button" onClick = {refetch}>Reintentar</button>
                </div>
            )}

            {!loading && !error &&data?.album &&(
                <SearchResults
                songs={data.album}
                library={library}
                onAdd={addOrRemoveSong}
                />
            )}

            {!loading && !error && data && !data.album && artist &&(
                <p>No se encontro album</p>
            )}

            <Library
            songs={library}
            onRemove={addOrRemoveSong}
            />
        </div>
    );

};

export default Home;