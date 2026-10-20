import React, {useState} from "react";
import {SearchForm, SearchInput, SearchButton} from "./Bar.styles";

const SearchBar = ({onSearch}) =>{
    const [artist,setArtist] = useState("");
    const handleSubmit =(e) => {
        e.preventDefault();

        if (artist.trim()) {
            onSearch(artist);
        }
    };
    return (
        <SearchForm onSubmit ={handleSubmit}>
            <SearchInput
              type="text"
              placeholder="Buscar artista"
              value={artist}
              onChange={(e) =>setArtist (e.target.value)}
            />

            <SearchButton type="submit">
                Buscar
            </SearchButton>
        </SearchForm>
    );
};

export default SearchBar;
