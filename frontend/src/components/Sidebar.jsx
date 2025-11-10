import React, {useState} from "react";
import api from "../lib/axios";

import { RiPushpinFill } from "react-icons/ri";
import { MdEdit } from "react-icons/md";
import { FaTag } from "react-icons/fa";

function Sidebar({showPinnedOnly, setShowPinnedOnly, showEditTagsForm, setShowEditTagsForm}) {
    
    return (
        <div className="bg-gray-100 p-4 w-50 fixed h-full ">
            <div className="h-50">
                <button className={`flex items-center gap-2 px-3 py-1 ${showPinnedOnly ? "bg-gray-200" : "bg-gray-100"} hover:bg-gray-300 cursor-pointer rounded`} onClick={() => setShowPinnedOnly(!showPinnedOnly)}>
                    <RiPushpinFill className="w-5 h-5 text-yellow-500" /> Pinned 
                </button>
                <button className="flex items-center gap-2 px-3 py-1 mt-4 bg-gray-100 hover:bg-gray-300 cursor-pointer rounded">
                    <FaTag className="w-4 h-4 text-blue-400 ml-1" /> Tag
                </button>
                <button className={`flex items-center gap-2 px-3 py-1 ${showEditTagsForm ? "bg-gray-200" : "bg-gray-100"} mt-4 hover:bg-gray-300 cursor-pointer rounded`} onClick={() => setShowEditTagsForm(!showEditTagsForm)}>
                    <MdEdit className="w-5 h-5" /> Edit Tags
                </button>
            </div>
        </div>
    )
}

export default Sidebar;