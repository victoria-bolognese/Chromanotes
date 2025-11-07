import React, {useState} from "react";
import api from "../lib/axios";
import NotesList from "../components/NotesList";
import Note from "../../../backend/src/models/Note";

import { RiPushpinFill } from "react-icons/ri";


function HomePage() {

    // States to control whether to show the NoteForm component for adding or editing a note
    const [displayAddNoteForm, setDisplayAddNoteForm] = useState(false);
    const [displayEditNoteForm, setDisplayEditNoteForm] = useState(false);

    // State to hold the current note being edited, null if no note is being edited
    const [noteToEdit, setNoteToEdit] = useState(null);

    // State to control whether to show only pinned notes
    const [showPinnedOnly, setShowPinnedOnly] = useState(false);


    // When the NoteForm is submitted, make a POST request to add the new note and hide the NoteForm component
    const handleAddNoteFormSubmit = async ({title, content }) => {
        if(!title || !content) {
            alert("Please fill in both title and content");
            return;
        }

        try{
            const note = await api.post("/notes", {title, content});
            console.log("Note added successfully, ", note);
            setDisplayAddNoteForm(false);
        } catch (error) {
            console.error("Error adding note:", error);
        }
    };

    
    // When the Edit Note form is submitted, make a PUT request to edit the note and hide the NoteForm component
    const handleEditNoteFormSubmit = async ({title, content}) => {
        if(!title || !content) {
            alert("Please fill in both title and content");
            return;
        }

        try {
            const note = await api.put(`/notes/${noteToEdit._id}`, {title, content});
            console.log("Note edited successfully, ", note);
            setDisplayEditNoteForm(false);
            setNoteToEdit(null);
        } catch (error) {
            console.error("Error editing note:", error);
        }
    };

    // When the Add Note button is clicked, show the NoteForm component
    const handleAddNoteButtonClick = () => {
        console.log("Add Note button clicked");
        setDisplayAddNoteForm(true);
        setDisplayEditNoteForm(false);
    };

    // When the Edit Note button is clicked, show the NoteForm component
    const handleEditNoteButtonClick = (note) => {
        console.log("Edit Note button clicked");
        setDisplayEditNoteForm(true);
        setDisplayAddNoteForm(false);

        setNoteToEdit(note);
    };

    // When a NoteForm is open and the back button is clicked, hide the NoteForm component
    const handleNoteFormBackButton = () => {
        console.log("Back button clicked");
        setDisplayAddNoteForm(false);
        setDisplayEditNoteForm(false);
    };



    return (
        <div>
            <Header onAddNote={handleAddNoteButtonClick} />
            <Sidebar showPinnedOnly={showPinnedOnly} setShowPinnedOnly={setShowPinnedOnly} />
            {!displayAddNoteForm && !displayEditNoteForm &&
                <div>

                <NotesList showPinnedOnly={showPinnedOnly} handleEdit={handleEditNoteButtonClick} />

                </div>
            }

            {!displayAddNoteForm && displayEditNoteForm &&
                <NoteForm purpose={"Edit"} onSubmit={handleEditNoteFormSubmit} noteTitle={noteToEdit.title} noteContent={noteToEdit.content} handleBackButton={handleNoteFormBackButton} />
            }



            {/* If displayAddNoteForm is true, show the NoteForm component */}
            {displayAddNoteForm && 
                <NoteForm purpose={"Add"} onSubmit={handleAddNoteFormSubmit} noteTitle={null} noteContent={null} handleBackButton={handleNoteFormBackButton} />
            }

            
        </div>
    );
};

// Header component with title and Add Note button. Goes at the top of the page.
function Header({ onAddNote }) {
    return (
        <header className="flex justify-between bg-gray-200">
            <h1 className="ml-52">ChromaNotes</h1>
            <button className="bg-blue-500 text-white px-4 py-2 rounded" onClick={onAddNote}> Add Note </button>
        </header>
    );
}

function Sidebar({showPinnedOnly, setShowPinnedOnly}) {
    return (
        <div className="bg-gray-100 p-4 w-50 fixed h-full ">
            <button className={`flex items-center gap-2 px-3 py-1 ${showPinnedOnly ? "bg-gray-200" : "bg-gray-100"} hover:bg-gray-300 cursor-pointer rounded`} onClick={() => setShowPinnedOnly(!showPinnedOnly)}>
                <RiPushpinFill className="w-5 h-5 text-yellow-500" /> Pinned 
            </button>
        </div>
    )
}
// Must provide onSubmit prop from wherever this form is used. The form doesn't make any API calls itself. onSubmit is 
// whatever function you want to run when the form is submitted. 

// noteTitle and noteContent are optional. If provided, they will be the initial value of the title and content input fields (say when editing a note)
function NoteForm({purpose, onSubmit, noteTitle, noteContent, handleBackButton}) {
    const [title, setTitle] = useState(
        noteTitle === null ? "" : noteTitle
    );
    const [content, setContent] = useState(
        noteContent === null ? "" : noteContent
    );

    const handleSubmit = (e) => {
        e.preventDefault();
        onSubmit({title, content });
    };

    return (
        <div className="min-h-[90vh] flex items-center">
            <div className="md:w-106 mx-auto bg-blue-200 active:none">
                    <form className="grid" onSubmit={handleSubmit}>
                        <input className="outline-none" id="note-title" type="text" placeholder="Title" value={title} required onChange={(e) => setTitle(e.target.value)} />
                        <textarea className="outline-none" id="note-content" style={{ rows: 5, cols: 20 }} placeholder="Note content" value={content} required onChange={(e) => setContent(e.target.value)}></textarea>
                        <button className="bg-blue-400 mx-auto md:w-30 border-2 rounded-full"  type="submit">{purpose} Note</button>
                    </form>
                    <button className="bg-blue-500 text-white px-4 py-2 rounded" onClick={handleBackButton} > Back </button>
            </div>
        </div>
    );
}

export default HomePage;