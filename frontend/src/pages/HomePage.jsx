import React, {useState} from "react";
import api from "axios";

function HomePage() {

    const handleButtonClick = async ({ title, content }) => {
        if(!title || !content) {
            alert("Please fill in both title and content");
            return;
        }

        try{
            const note = await api.post("http://localhost:5001/api/notes", {title, content});
            console.log("Note added successfully, ", note);
        } catch (error) {
            console.error("Error adding note:", error);
        }
    };

    return (
        <div className="h-screen flex items-center">
            <div className="md:w-106 mx-auto">
                <NoteForm onSubmit={handleButtonClick} />
            </div>
        </div>
    );
};

// Must provide onSubmit prop from wherever this form is used. The form doesn't make any API calls itself.
function NoteForm({ onSubmit }) {
    const [title, setTitle] = useState("");
    const [content, setContent] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();
        onSubmit({ title, content });
    };

    return (
        <div className="bg-blue-200 active:none"> 
            <form className="grid" onSubmit={handleSubmit}>
                <input className="outline-none" id="note-title" type="text" placeholder="Title" value={title} required onChange={(e) => setTitle(e.target.value)} />
                <textarea className="outline-none" id="note-content" style={{ rows: 5, cols: 20 }} placeholder="Note content" value={content} required onChange={(e) => setContent(e.target.value)}></textarea>
                <button className="bg-blue-400 mx-auto md:w-30 border-2 rounded-full"  type="submit">Add Note</button>
            </form>
        </div>
    );
}

export default HomePage;