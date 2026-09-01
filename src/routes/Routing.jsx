import React from "react"
import { Routes, Route, BrowserRouter } from "react-router-dom";
import { Contact } from "../pages/contact";
import { Home } from "../Home/Home";

function Routing() {

    return (
        <BrowserRouter>
            <Routes>
                <Route path="/Home" element={<Home />} />
                <Route path="/Contact" element={<Contact />} />
            </Routes>
        </BrowserRouter>
    );
}

export { Routing };