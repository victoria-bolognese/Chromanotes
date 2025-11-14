import { useEffect } from "react";
import React from "react";
import { useState } from "react";
import api from "../lib/axios";
import toast from "react-hot-toast";

import { MdEdit } from "react-icons/md";
import { TrashIcon } from "@heroicons/react/24/solid";


function EditTagsForm({tags, setTags, setShowEditTagsForm }) {
    const [tagToEdit, setTagToEdit] = useState("");
    const [editing, setEditing] = useState(false);

    return (
    <div className="fixed inset-0 bg-black/10 flex items-center justify-center z-50 " id="myModal">
        <div className="bg-white w-4/5 max-w-lg p-6 rounded shadow-lg relative">
            <button className="absolute top-2 right-3 text-gray-400 text-2xl font-bold hover:text-black" id="closeModal" onClick={() => setShowEditTagsForm(false)}>
                &times;
            </button>

            <h2 className="text-xl font-semibold mb-4">Edit Tags</h2>
                <div className="block">
                    <button> <TrashIcon className="w-5 h-5 text-red-600" /> </button>
                    <div className ="note-tag-button inline-block ps-2 mt-2 mb-1 ml-2 mr-2 bg-green-200 rounded-full px-2 py-1"> Tag2 </div>
                </div>
                <div className ="block mt-5">
                    <input type="text" className="border border-gray-300 rounded mb-2 px-2 py-1 w-40" placeholder="Enter tag name" />
                    <button className="inline bg-blue-400 mx-auto md:w-15 border-2 rounded-full"> Add</button>
                </div>
        </div>
    </div>
    );
}


export default EditTagsForm;