import React, {useState} from "react";
import api from "../lib/axios";

// Header component with title and Add Note button. Goes at the top of the page.

function Header({ onAddNote }) {
    return (
        <header className="flex justify-between bg-gray-200">
            <h1 className="ml-52 font-semibold text-2xl">ChromaNotes</h1>
            <button className="bg-blue-500 text-white px-4 py-2 rounded" onClick={onAddNote}> Add Note </button>
        </header>
    );
}

export default Header;