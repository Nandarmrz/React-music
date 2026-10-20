import React from "react";
import {Routes, Route} from "react-router-dom";
import {ThemeProvider} from "styled-components";
import Home from "./pages/Home";
import SongDetail from "./pages/SongDetail";
import GlobalStyle from "./GlobalStyle";
import theme from "./theme";

const App =() => {
  return (
  <ThemeProvider theme ={theme}>
    <GlobalStyle />
    <Routes>
      <Route path="/" element = {<Home/>} />
      <Route path="/song/:id" element = {<SongDetail/>} />
    </Routes>
  </ThemeProvider>
  );
};

export default App;