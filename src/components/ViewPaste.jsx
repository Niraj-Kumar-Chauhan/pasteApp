import React, { useEffect, useState } from "react";
import { useParams, useSearchParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { addToPastes, updateToPastes } from "../redux/pasteSlice";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCopy } from "@fortawesome/free-solid-svg-icons";
import toast from "react-hot-toast";

function ViewPaste() {
  const { id } = useParams();
  const allPaste = useSelector((state) => state.paste.pastes);

  const paste = allPaste.filter((p) => p._id === id)[0];
  console.log("Final paste: ", paste);
  return (
    <div>
      <div className="flex flex-row gap-5 place-content-between">
        <input
          className="p-2 rounded-2xl mt-2 w-[60%] bg-gray-700 outline-none"
          type="text"
          placeholder="enter title here"
          disabled
          value={paste.title}
          onChange={(e) => setTitle(e.target.value)}
        />
      </div>
      <div className="border border-blue-400 rounded-2xl flex flex-col mt-5 ">
        <FontAwesomeIcon
          icon={faCopy}
          onClick={() => {
            navigator.clipboard.writeText(paste.content);
            toast.success("copied content");
          }}
          className="mt-2 ml-[90%] cursor-pointer"
        />
        <textarea
          className="bg-gray-900 rounded-b-2xl min-w-[500px] p-4 outline-none border-t mt-3"
          value={paste.content}
          onChange={(e) => setValue(e.target.value)}
          placeholder="enter content here"
          disabled
          rows={20}
        />
      </div>
    </div>
  );
}

export default ViewPaste;
