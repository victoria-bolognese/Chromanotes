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
function NoteForm({purpose, onSubmit, noteID, noteTitle, noteContent, noteColour, noteTags, noteFontFamily, allTags, handleBackButton}) {
    const [title, setTitle] = useState(
        noteTitle === null ? "" : noteTitle
    );
    const [content, setContent] = useState(
        noteContent === null ? "" : noteContent
    );

    const [images, setImages] = useState(
        noteID ? noteID.images : null
    );

    const [tags, setTags] = useState(
        Array.isArray(noteTags) ? noteTags : []
    );

    //States for style
    const [colour, setColour] = useState(noteColour ?? "#FDE68A"); //default colour
    const [fontStyle, setFont] = useState(noteFontFamily ?? "arial");

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log("Submitting note with colour:", colour);
        onSubmit({title, content, tags, color: colour, fontStyle, images});
    };

    const handleFileSelect = (e) => {
        const files = e.target.files[0];
        setImages(files);
    };
    const textStyle = {
        fontFamily: getFontFamily(fontStyle)
    };

    const editTag = (tag) => {
        setTags(prevTags =>
            prevTags.some(t => t === tag._id)  
            ? prevTags.filter(t => t !== tag._id)  
            : [...prevTags, tag._id]                      
        );
    };
    return (
        <div className="min-h-[90vh] flex items-center">
            <div className="relative pl-5 pr-5 md:w-106 mx-auto active:none" style={{backgroundColor: colour}}>
            <div className="relative pl-5 pr-5 md:w-106 mx-auto active:none" style={{backgroundColor: colour}}>
                    <button className="absolute top-2 right-3 text-gray-400 text-2xl font-bold hover:text-black" id="closeModal" onClick={handleBackButton} >
                        &times;
                    </button>
                    <form className="grid mt-6 mb-6" onSubmit={handleSubmit}>
                        <input className="outline-none" id="note-title" type="text" placeholder="Title" value={title} required onChange={(e) => setTitle(e.target.value)} style={textStyle} />
                        <textarea className="outline-none" id="note-content" rows={5} cols={20} placeholder="Note content" value={content} required onChange={(e) => setContent(e.target.value)} style={textStyle}></textarea>
                        <StyleControl colour={colour} setColour={setColour} fontStyle={fontStyle} setFont={setFont}/>
                        <div className="note-tag-menu top-full mr-2 mt-2 mb-4 z-50">
                        <div className="note-tag-menu top-full mr-2 mt-2 mb-4 z-50">
                            {allTags?.map(tag => (
                                <button key={tag._id} className ={`note-tag-button border-2 ${tags.some(t => t === tag._id) ? 'border-black' : 'border-transparent'} box-border inline-block ps-2 mt-5 mb-1 mr-2 bg-blue-200 rounded-full px-2 py-1`} 
                                <button key={tag._id} className ={`note-tag-button border-2 ${tags.some(t => t === tag._id) ? 'border-black' : 'border-transparent'} box-border inline-block ps-2 mt-5 mb-1 mr-2 bg-blue-200 rounded-full px-2 py-1`} 
                                onClick= {(e) => {e.preventDefault(); editTag(tag);}}>{tag.name}</button>
                            ))}
                        </div>
                        <label className="text-center bg-blue-400 inline-block md:w-30 border-2 rounded-full font-medium mt-4 mb-2" htmlFor="note-image">Attach Image</label>
                        <input className="hidden" id="note-image" type="file" accept="image/*" onChange={(e) => handleFileSelect(e)} />
                        <span> {images ? images.name : "No files chosen"} </span>
                        <button className="bg-blue-400 mx-auto mt-10 md:w-30 border-2 rounded-full"  type="submit">{purpose} Note</button>
                    </form>
            </div>
        </div>
    );
}

export default NoteForm;