import { useEffect } from "react";
import React from "react";
import { useState } from "react";
import api from "../lib/axios";
import toast from "react-hot-toast";
import { TrashIcon } from "@heroicons/react/24/solid";

//Show all notes
export default function NotesList({handleEdit}){
    const [notes, setNotes] = useState([]);
    const [loading, setLoading] = useState(true);

    //Load notes
    useEffect(() => {
        const fetchNotes = async () => {
            try {
                const res = await api.get("/notes"); 
                setNotes (res.data || []);
            }catch(error){
                toast.error("Failed to load notes");
            }finally{
                setLoading(false);
            }
        };

        fetchNotes();
    }, []);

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
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3 p-4">
            {notes.map((note) => {
                const id= note._id || note.id;

                return (
                    <div key={id} className="card bg-base-200 shadow">
                        <div className="card-body flex flex-col justify-between">
                            <h3 className="card-title text-base">{note.title}</h3>
                            <p className="text-sm whitespace-pre-wrap">{note.content}</p>

                            <div className="flex justify-end mt-4">
                                <button
                                    className="btn btn-primary btn-sm mr-2"
                                    onClick={() => handleEdit && handleEdit(note)}
                                >
                                    Edit
                                </button>
                                <button className="btn btn-error btn-sm" onClick={() => handleDelete(id)}>
                                    <TrashIcon className="w-5 h-5 text-red-600" />
                                </button>

                            </div>
                        </div>
                    </div>
                );
            })}
        </div>
    );
}