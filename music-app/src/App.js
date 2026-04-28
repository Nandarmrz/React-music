import React, { Component } from "react";
import Header from "./components/Header";
import Song from "./components/Song";
import "./App.css";

class App extends Component {
  componentDidMount() {
    console.log("Cargado correctamente");
  }

  render () {
    return (
      <div className="App">
        <Header />

        <div className="song-list">
          <Song
          titulo="In your eyes"
          artista="The weeknd"
          duracion="3:57"
        />
        <Song 
        titulo="Fondo de pantalla"
        artista="Bohemio & Sofi Saar"
        duracion="2:29"
        />
        <Song 
        titulo="More than Words"
        artista="Back beach all starts"
        duracion="2:50"
        />
        </div>
      </div>
    );
  }
}

export default App; 