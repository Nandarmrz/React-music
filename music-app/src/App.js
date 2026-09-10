import React from "react";
import {Routes, Route} from "react-router-dom";
import Home from "./pages/Home";
import SongDetail from "./pages/SongDetail";

const App =() => {
  return (
    <Routes>
      <Route path="/" element = {<Home/>} />
      <Route path="/song/:id" element = {<SongDetail/>} />
    </Routes>
  );
};

export default App;