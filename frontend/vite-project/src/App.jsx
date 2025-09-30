 


import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";

import Login from "./components/Login"; 
import Chatapp from "./components/Chatapp";
import "./App.css";

const App = () => {
  const user = localStorage.getItem("chatUser");

  return (
    <Router>
      <Routes>
         <Route path="/" element={<Login />} />
        <Route
          path="/chat"
          element={<Chatapp />}
        />
       
      </Routes>
    </Router>
  );
};

export default App;






