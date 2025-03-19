/*
import React from "react";

const App = () => {
    return(
        <div>

            <h1>Hello App !</h1>
        </div>
    )
}

export default App

*/
import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import 'antd/dist/reset.css'; 

import Home from './HomePage';
import About from './AboutPage';

import ProfilePage from './profilePage'
import Password from './password'
import Verify from './Verify'



const App = () => {
    return (
        <Router>  {/* ✅ Wrap everything inside BrowserRouter */}
            <Routes>
                <Route path="/home" element={<Home />} />
                <Route path="/about" element={<About />} />

                <Route path="/" element={<ProfilePage/>} />
                <Route path="/pass" element={<Password/>} />
                <Route path="/verify" element={<Verify/>} />

            </Routes>
        </Router>
    );
};

export default App;
