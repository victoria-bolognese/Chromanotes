import React, { useState } from "react";


// Must provide onSubmit prop from wherever this form is used. The form doesn't make any API calls itself. onSubmit is 
// whatever function you want to run when the form is submitted. 

// noteTitle and noteContent are optional. If provided, they will be the initial value of the title and content input fields (say when editing a note)
function NoteForm({purpose, onSubmit, noteTitle, noteContent, tags, handleBackButton}) {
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
                            <textarea rows={8} className="outline-none" id="note-content" placeholder="Note content" value={content} required onChange={(e) => setContent(e.target.value)}></textarea>
                            <div className="shadow note-tag-menu top-full left-10 mt-2 mb-10 z-50 bg-white dark:bg-neutral-800 border border-gray-300">
                                <div className ="note-tag-button inline-block ps-2 mt-5 mb-1 ml-2 mr-2 bg-blue-200 rounded-full px-2 py-1"> Tag1 </div>
                                <div className ="note-tag-button inline-block ps-2 mt-2 mb-1 ml-2 mr-2 bg-green-200 rounded-full px-2 py-1"> Tag2 </div>
                                <div className ="block ml-3">
                                    New Tag
                                    <input type="text" className="-5 border border-gray-300 rounded ml-6 mb-2 px-2 py-1 w-40" placeholder="Enter tag name" />
                                </div>
                            </div>
                            <button className="bg-blue-400 mx-auto md:w-30 border-2 rounded-full"  type="submit">{purpose} Note</button>
                        </form>
                        <button className="bg-blue-500 text-white px-4 py-2 rounded" onClick={handleBackButton} > Back </button>
                </div>
            </div>
    );
}

export default NoteForm;