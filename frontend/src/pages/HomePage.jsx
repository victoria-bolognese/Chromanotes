import React, {useState} from "react";
import api from "axios";

const HomePage = () => {
    const [title, setTitle] = useState("");
    const [content, setContent] = useState("");

    const handleButtonClick = async (e) => {
        e.preventDefault();

        if(!title || !content) {
            alert("Please fill in both title and content");
            return;
        }

        try{
            await api.post("http://localhost:5001/api/notes", {title, content});
            console.log("Note added successfully");
        } catch (error) {
            console.error("Error adding note:", error);
        }
    };

    return (
        <form onSubmit={handleButtonClick}>
            <input type="text" placeholder="Title" required onChange={(e) => setTitle(e.target.value)}/>
            <textarea style={{rows: 5, cols: 20}} placeholder="Note content" required onChange={(e) => setContent(e.target.value)}></textarea>
            <button type="submit">Add Note</button>
        </form>
    );
};

export default HomePage;