import React, {useState} from "react";
import api from "../lib/axios";

import NotesList from "../components/NotesList";
import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import NoteForm from "../components/NoteForm";
import EditTagsForm from "../components/EditTagsForm";

import Note from "../../../backend/src/models/Note";



function HomePage() {

    // States to control whether to show the NoteForm component for adding or editing a note
    const [displayAddNoteForm, setDisplayAddNoteForm] = useState(false);
    const [displayEditNoteForm, setDisplayEditNoteForm] = useState(false);

    // State to hold the current note being edited, null if no note is being edited
    const [noteToEdit, setNoteToEdit] = useState(null);

    // State to control whether to show only pinned notes
    const [showPinnedOnly, setShowPinnedOnly] = useState(false);

    // State to control the edit tags form 
    const [showEditTagsForm, setShowEditTagsForm] = useState(false);

    const [tags, setTags] = useState([]);
    
    // When the NoteForm is submitted, make a POST request to add the new note and hide the NoteForm component
    const handleAddNoteFormSubmit = async ({title, content, color, fontStyle }) => {
        if(!title || !content) {
            alert("Please fill in both title and content");
            return;
        }
 
        try{ 
            console.log("POST payload:", {title, content, color, fontStyle});
            const {data: createdNote} = await api.post("/notes", {title, content, color, fontStyle});
            console.log("Note added successfully, ", createdNote.color);
            setDisplayAddNoteForm(false);
        } catch (error) {
        console.error("Error adding note:", error);
        }
    };


    
    // When the Edit Note form is submitted, make a PUT request to edit the note and hide the NoteForm component
    const handleEditNoteFormSubmit = async ({title, content, color, fontStyle}) => {
        if(!title || !content) {
            alert("Please fill in both title and content");
            return;
        }

        try {
          const { data: updated } = await api.put(`/notes/${noteToEdit._id}`, {title, content, color, fontStyle});
          console.log("Note edited successfully", updated);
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
            <Sidebar showPinnedOnly={showPinnedOnly} setShowPinnedOnly={setShowPinnedOnly} tags={tags} showEditTagsForm={showEditTagsForm} setShowEditTagsForm={setShowEditTagsForm} />
            {!displayAddNoteForm && !displayEditNoteForm &&
                <div>
                    <NotesList showPinnedOnly={showPinnedOnly} handleEdit={handleEditNoteButtonClick} />
                    {showEditTagsForm && <EditTagsForm tags={tags} setTags={setTags} setShowEditTagsForm={setShowEditTagsForm} />}

                </div>
            }

            {!displayAddNoteForm && displayEditNoteForm &&
                <NoteForm purpose={"Edit"} onSubmit={handleEditNoteFormSubmit} noteTitle={noteToEdit.title} noteContent={noteToEdit.content} noteColour={noteToEdit.color} noteFontFamily={noteToEdit.fontStyle} tags={tags} handleBackButton={handleNoteFormBackButton} />
            }



            {/* If displayAddNoteForm is true, show the NoteForm component */}
            {displayAddNoteForm && 
                <NoteForm purpose={"Add"} onSubmit={handleAddNoteFormSubmit} noteTitle={null} noteContent={null} tags={tags} handleBackButton={handleNoteFormBackButton} />
            }

            
        </div>
    );
};





export default HomePage;