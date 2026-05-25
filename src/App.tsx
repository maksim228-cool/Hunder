import React from 'react';
import './App.css';
import { BrowserRouter, Routes, Route } from "react-router";

import MainPage from './components/MainPage';
import AuthorizeComp from './components/AuthorizeComp';

function App() {
  return (
    <BrowserRouter>
    <Routes>
    <Route path="/" element={<AuthorizeComp/>}/>
    <Route path="/main" element={<MainPage/>}/>
    </Routes>
    </BrowserRouter>
  );
}

export default App;
