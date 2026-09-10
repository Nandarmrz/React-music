import React, {useState} from "react";
import Header from "../components/Header/Header";
import SearchBar from "../components/SearchBar/SearchBar";
import SearchResults from "../components/SearchResults/SearchResults";
import useFetch from "../hooks/useFetch";


const Home = () => {
    const [artist, setArtist] = useState ("colplay");

    const url = `https://www.theaudiodb.com/api/v1/json/2/searchalbum.php?s=${artist}`;
    const {
        data,
        loading,
        error,
        refetch
    } = useFetch(url);

    return (
        <div>
            <Header/>

            <SearchBar onSearch={setArtist}/>
            {loading && <p>Loading...</p>}
            {error && (
                <div>
                    <p>Hubo un error al cargar los resultados</p>
                    <button onClick = {refetch}>Reintentar</button>
                </div>
            )}
            {data?.album && (
                <SearchResults songs={data.album} />
            )}
        </div>
    );
};

export default Home;