import React from "react";
import Header from "../components/Header";
import HeaderNav from "../components/HeaderNav";
import { Route, Routes } from "react-router-dom";
import Main from "../pages/Main";

function App (){
  return(
    <div>
      <Header/>
      <HeaderNav/>
      <Routes>
        <Route path="/" element={<Main/>}/>
      </Routes>
    </div>
  )
};

export default App;