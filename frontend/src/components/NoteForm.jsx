import React, { useState } from "react";
import StyleControl from "../components/StyleControl";

const getFontFamily = (fontValue) => {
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

// Must provide onSubmit prop from wherever this form is used. The form doesn't make any API calls itself. onSubmit is 
// whatever function you want to run when the form is submitted. 

// noteTitle and noteContent are optional. If provided, they will be the initial value of the title and content input fields (say when editing a note)
function NoteForm({purpose, onSubmit, noteTitle, noteContent, noteColour, noteFontFamily, tags, handleBackButton}) {
    const [title, setTitle] = useState(
        noteTitle === null ? "" : noteTitle
    );
    const [content, setContent] = useState(
        noteContent === null ? "" : noteContent
    );

    //States for style
    const [colour, setColour] = useState(noteColour ?? "#FDE68A"); //default colour
    const [fontStyle, setFont] = useState(noteFontFamily ?? "arial");

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log("Submitting note with colour:", colour);
        onSubmit({title, content, pinned: false, color: colour, fontStyle });
    };

    const textStyle = {
        fontFamily: getFontFamily(fontStyle)
    };

    return (
        <div className="min-h-[90vh] flex items-center">
            <div className="md:w-106 mx-auto active:none" style={{backgroundColor: colour}}>
                    <form className="grid" onSubmit={handleSubmit}>
                        <input className="outline-none" id="note-title" type="text" placeholder="Title" value={title} required onChange={(e) => setTitle(e.target.value)} style={textStyle} />
                        <textarea className="outline-none" id="note-content" rows={5} cols={20} placeholder="Note content" value={content} required onChange={(e) => setContent(e.target.value)} style={textStyle}></textarea>
                        <StyleControl colour={colour} setColour={setColour} fontStyle={fontStyle} setFont={setFont}/>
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