import React, { useState } from "react";
import "./style.css";
import { useDispatch, useSelector } from "react-redux";
import { removeFromPastes } from "../redux/pasteSlice";
import toast from "react-hot-toast";
import { NavLink, useParams } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faTrash } from "@fortawesome/free-solid-svg-icons";
import { faEdit } from "@fortawesome/free-solid-svg-icons";
import { faEye } from "@fortawesome/free-solid-svg-icons";
import { faCopy } from "@fortawesome/free-solid-svg-icons";
import { faShare } from "@fortawesome/free-solid-svg-icons";

function Paste() {
  const pastes = useSelector((state) => state.paste.pastes);

  const [searchTerm, setSearchTerm] = useState("");
  const { id } = useParams();

  const dispatch = useDispatch();

  const filterData = pastes.filter((paste) =>
    paste.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  function handleDelet(pasteId) {
    dispatch(removeFromPastes(pasteId));
  }

  const shereData = useSelector((state) => state.paste.pastes);

  const handleShere = async (pasteId) => {
    const pasteData = shereData.find((p) => p?._id === pasteId);
    console.log(pasteData.content);
    const paste = {
      title: pasteData.title,
      text: pasteData.content,
      url: `${window.location.origin}/pastes/${pasteData._id}`,
    };
    try {
      if (navigator.share) {
        await navigator.share(paste);
        toast.success("content shered successfully");
      } else {
        alert("web shere API not supporte in this browser");
      }
    } catch (err) {
      console.log("Error sharing", err);
    }
  };
  return (
    <div>
      <input
        type="search"
        className="p-2 rounded-2xl min-w-[600px] mt-5 bg-black outline-none"
        placeholder="search here"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />
      <div className=" notes-container flex flex-col border p-2 rounded-2xl mt-4 overflow-y-auto h-screen">
        {filterData.length > 0 &&
          filterData.map((paste) => {
            return (
              <div
                className="mt-5 border rounded-2xl flex flex-row p-4  place-content-between "
                key={paste._id}
              >
                <div>
                  <div>{paste.title}</div>

                  <div>{paste.content}</div>
                </div>

                <div className="flex flex-col gap-2  justify-end align-middle">
                  <div className="flex flex-row justify-center align-middle gap-2 ml-13">
                    <button>
                      <NavLink to={`/?pasteId=${paste?._id}`}>
                        <FontAwesomeIcon
                          icon={faEdit}
                          className="cursor-pointer"
                        />
                      </NavLink>
                    </button>

                    <button>
                      <NavLink to={`/pastes/${paste?._id}`}>
                        <FontAwesomeIcon icon={faEye} />
                      </NavLink>
                    </button>

                    <button>
                      <FontAwesomeIcon
                        icon={faTrash}
                        onClick={() => handleDelet(paste?._id)}
                        style={{ outline: "none", border: "none" }}
                      />
                    </button>
                    <button>
                      <FontAwesomeIcon
                        icon={faCopy}
                        onClick={() => {
                          navigator.clipboard.writeText(paste.content);
                          toast.success("copied");
                        }}
                      />
                    </button>

                    <button>
                      <FontAwesomeIcon
                        icon={faShare}
                        onClick={() => handleShere(paste._id)}
                      />
                    </button>
                  </div>
                  <div className=" text-end">{paste.createdAt}</div>
                </div>
              </div>
            );
          })}
      </div>
    </div>
  );
}

export default Paste;
