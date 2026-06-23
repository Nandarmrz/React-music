import React, { useState, useEffect } from "react";
import Header from "./components/Header/Header";
import SearchResults from "./components/SearchResults/SearchResults";
import Library from "./components/Library/Library";
import "./App.css";

const App = () =>{
  const [searchResults] = useState ([
    {
      id: 1,
      title: "In your eyes",
      artist: "The weeknd",
      duration: "3:57" 
    },
    {
      id:2,
      title: "Fondo de pantalla",
      artist: "Bohemio & Sofi Saar",
      duration: "2:29"
    },
    {
      id:3,
      title: "More than Words",
      artist: "Back beach all starts",
      duration: "2:50"
    }
  ]);

  const [library, setLibrary] = useState ([]);

  const addToLibrary = (song) => {
    const exists = library.find (
      (item) => item.id === song.id
    );
    if (!exists) {
      setLibrary([...library, song]);
    }
  };

  useEffect (() => {
    console.log(
      `Biblioteca actualizada. Canciones guardadas: ${library.length}`
    );
  }, [library]); 

  return (
    <div className="App">
      <Header/>

      <div className="container">
        <SearchResults 
          songs={searchResults}
          onAddSong ={addToLibrary}
        />
        <Library songs={library}/>
      
      </div>
    </div>
  );
};

export default App;