import { useEffect } from "react";
import React from "react";
import { useState } from "react";
import api from "../lib/axios";
import toast from "react-hot-toast";

import { TrashIcon } from "@heroicons/react/24/solid";
import { RiPushpinFill } from "react-icons/ri";
import { MdEdit } from "react-icons/md";
import { RiUnpinFill } from "react-icons/ri";
import { FaPlusCircle } from "react-icons/fa";


//Show all notes
export default function NotesList({showPinnedOnly, handleEdit}){
    const [notes, setNotes] = useState([]);
    const [loading, setLoading] = useState(true);
    const [sortOrder, setSortOrder] = useState("modifiedLatest");
    const sortNotes = (notes, sortOrder) => {
    return (notes || []).sort((a, b) => {
            if (b.pinned !== a.pinned) return b.pinned - a.pinned;

            switch (sortOrder) {
            case "createdEarliest":
                return new Date(a.createdAt) - new Date(b.createdAt);
            case "createdLatest":
                return new Date(b.createdAt) - new Date(a.createdAt);
            case "modifiedEarliest":
                return new Date(a.updatedAt) - new Date(b.updatedAt);
            case "modifiedLatest":
                return new Date(b.updatedAt) - new Date(a.updatedAt);
            default:
                return 0;
            }
        });
    };
    const [noteToEditTag, setNoteToEditTag] = useState(null);
    //Load notes
    useEffect(() => {
        const fetchNotes = async () => {
            try {
                const res = await api.get("/notes");
                setNotes(sortNotes(res.data, sortOrder) || []);
      
            } catch(error) {
                toast.error("Failed to load notes");
            } finally {
                setLoading(false);
            }
        };
        fetchNotes();
    }, [sortOrder]);
    

    useEffect(() => {
    const handleClick = (event) => {
        // If click is NOT inside either the button that opens the tag menu
        // or the tag menu itself, close it.
        if (
        !event.target.closest(".note-tag-button") &&
        !event.target.closest(".note-tag-menu")
        ) {
        setNoteToEditTag(null);
        }
    };

    window.addEventListener("click", handleClick);
    return () => window.removeEventListener("click", handleClick);
    }, []);

    const displayedNotes = showPinnedOnly ? notes.filter((note) => note.pinned) : notes;

    const handleEditTag = (note) => {
        console.log("Editing tag for note:", note);
        setNoteToEditTag(note);
    };

    //Delete note when user clicks delete button
    const handleDelete = async (noteId) => {
        const previousNotes = notes;

        //remove from UI
        setNotes((prev) => prev.filter((note) => (note._id) !== noteId));

        try {
            await api.delete(`/notes/${noteId}`);
            toast.success("Note deleted");
        } catch (error) {
            //if delete fails, put note back
            setNotes(previousNotes);
            toast.error("Failed to delete note");
        }
    };

    const handleUpdatePin = async (note) => {
        const previousNotes = notes;

        // Update UI
        let updatedNotes = previousNotes.map((n) => n._id === note._id ? { ...n, pinned: !n.pinned } : n );
        updatedNotes = updatedNotes.sort((a,b) => b.pinned - a.pinned);
        setNotes(updatedNotes);
        console.log(updatedNotes);

        try{
            await api.patch(`/notes/${note._id}/pin`);
            toast.success(note.pinned ? "Note unpinned" : "Note pinned");
        } catch (error) {
            setNotes(previousNotes);
            toast.error("Failed to update pin status");
        }
    }
    
    //Loading
    if (loading){
        return <div className="text-center py-10">Loading notes...</div>;
    }

    //No notes
    if (notes.length === 0){
        return (
            <div className="text-center py-10 text-gray-500">
                No notes found.
            </div>
        );
    }



    //Show all notes
    return (
        <div>
            <div className="mt-2 mb-2 flex-row-reverse flex">
                <div className="bg-gray-200 p-2 relative group mr-8">
                    <div className="cursor-pointer w-40 text-center">
                        Sort Notes
                    </div>
                    <div className="absolute top-full hidden group-hover:block bg-gray-200 min-w-[100px] shadow-lg p-3">
                        <button className="bg-white m-1 cursor-pointer" onClick={() => setSortOrder("createdEarliest")}> Date Created (Earliest)</button>
                        <button className="bg-white m-1 cursor-pointer" onClick={() => setSortOrder("createdLatest")}> Date Created (Latest)</button>
                        <button className="bg-white m-1 cursor-pointer" onClick={() => setSortOrder("modifiedEarliest")}> Date Modified (Earliest)</button>
                        <button className="bg-white m-1 cursor-pointer" onClick={() => setSortOrder("modifiedLatest")}> Date Modified (Latest)</button>
                    </div>
                </div>                   
            </div>
            <div className="ml-50 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3 p-4">
                {displayedNotes.map((note) => {
                    const id= note._id || note.id;
                    const bg = note.color || "#FDE68A";
                    const getFontStyle = (fontValue) => {
                        const fontMap = {
                            arial: "Arial, sans-serif",
                            times: "'Times New Roman', serif",
                            comic: "'Comic Sans MS', cursive", 
                            georgia: "Georgia, serif",
                            verdana: "Verdana, sans-serif",
                            courier: "'Courier New', monospace",
                            impact: "Impact, sans-serif",
                            trebuchet: "'Trebuchet MS', sans-serif",
                            garamond: "Garamond, serif",
                            brush: "'Brush Script MT', cursive"
                        };
                        return fontMap[fontValue] || "Arial, sans-serif";
                    };
                    const fontStyle = {
                        fontFamily:getFontStyle(note.fontStyle)
                    };
                    return (
                        <div key={id} className="card shadow" style={{backgroundColor: bg}}> 
                            <div className="card-body flex flex-col justify-between" style={fontStyle}> 
                                <h3 className="card-title text-base">{note.title}</h3>
                                <p className="text-sm whitespace-pre-wrap">{note.content}</p>

                                <div className="relative flex justify-start mt-4 ">
                                    <div className ="note-tag-button ps-2 mb-1 ml-2 mr-2 bg-blue-200 rounded-full px-2 py-1"> Tag </div>
                                    <button onClick={(e) => {e.stopPropagation(); handleEditTag(note)}}> <FaPlusCircle /> </button>
                                    {noteToEditTag !== null && noteToEditTag._id === note._id && 
                                        <div className="shadow note-tag-menu absolute top-full left-10 mt-2 z-50 w-50 bg-white dark:bg-neutral-800 border border-gray-300">
                                            <div className ="note-tag-button inline-block ps-2 mt-2 mb-1 ml-2 mr-2 bg-blue-200 rounded-full px-2 py-1"> Tag1 </div>
                                            <div className ="note-tag-button inline-block ps-2 mt-2 mb-1 ml-2 mr-2 bg-green-200 rounded-full px-2 py-1"> Tag2 </div>
                                            <div className ="block ml-3">
                                                New Tag
                                                <input type="text" className="border border-gray-300 rounded mb-2 px-2 py-1 w-40" placeholder="Enter tag name" />
                                            </div>
                                        </div>
                                    }

                                </div>
                                <div className="flex justify-end mt-4">
                                    <button className="cursor-pointer mr-2" onClick={() => handleUpdatePin(note)}>
                                        {note.pinned ? <RiPushpinFill className="w-5 h-5 text-yellow-500" /> : <RiUnpinFill className="w-5 h-5 text-gray-400" />}
                                    </button>
                                    <button className="cursor-pointer mr-2" onClick={() => handleEdit && handleEdit(note)} >
                                        <MdEdit className="w-5 h-5" />
                                    </button>
                                    <button  className="cursor-pointer mr-2" onClick={() => handleDelete(id)}>
                                        <TrashIcon className="w-5 h-5 text-red-600" />
                                    </button>
                                </div>
                                
                            
                            </div>
                        </div>
                ); })}
            </div>
        </div>
    );
}

