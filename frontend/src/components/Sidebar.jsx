import React, {useState} from "react";
import api from "../lib/axios";
import { RiPushpinFill } from "react-icons/ri";

function Sidebar({showPinnedOnly, setShowPinnedOnly}) {
    return (
        <div className="bg-gray-100 p-4 w-50 fixed h-full ">
            <button className={`flex items-center gap-2 px-3 py-1 ${showPinnedOnly ? "bg-gray-200" : "bg-gray-100"} hover:bg-gray-300 cursor-pointer rounded`} onClick={() => setShowPinnedOnly(!showPinnedOnly)}>
                <RiPushpinFill className="w-5 h-5 text-yellow-500" /> Pinned 
            </button>
        </div>
    )
}

export default Sidebar;