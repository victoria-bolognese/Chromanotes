import React, { useState } from "react";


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

export default NoteForm;