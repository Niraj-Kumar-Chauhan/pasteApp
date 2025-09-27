import React, { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom"
import { useDispatch, useSelector } from "react-redux";   // ✅ correct import
import { addToPastes, updateToPastes } from "../redux/pasteSlice";
import './style.css'

function Home() {
  const [title, setTitle] = useState("");
  const [value, setValue] = useState("");
  const [searchParams, setSearchParams] = useSearchParams();
  const pasteId = searchParams.get("pasteId");
  const allPaste = useSelector((state)=> state.paste.pastes)
  const dispatch = useDispatch()
  useEffect(()=> {
    if(pasteId){
      const paste = allPaste.find((p) => p._id === pasteId)
      setTitle(paste.title)
      setValue(paste.content)
    }
  }, [pasteId])
  console.log(pasteId)
  const today = new Date();

const options = { day: "numeric", month: "long", year: "numeric" };
const formattedDate = today.toLocaleDateString("en-GB", options);

console.log(formattedDate);

  function createPaste(){
    const paste = {
      title: title,
      content: value,
      _id: pasteId || Date.now().toString(36),
      createdAt:formattedDate,
    }

    if(pasteId){
      //update
      dispatch(updateToPastes(paste))
    }else{
      //create
      dispatch(addToPastes(paste))
    }

    //after creation
    setTitle('')
    setValue('')
    setSearchParams({})
  }
  
  return (
    <div className="home">
      <div className="flex flex-row gap-5 place-content-between">
        <input
          className="p-2 rounded-2xl mt-2 w-[60%] bg-gray-700 outline-none"
          type="text"
          placeholder="enter title here"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <button className="p-2 rounded-2xl mt-2"
        style={{backgroundColor: "blue"}}
        onClick={createPaste}
        >
          {pasteId ? "Update My Paste" : "Create My Paste"}
        </button>
      </div>
      <div>
        <textarea
          className="bg-gray-900 rounded-2xl mt-4 min-w-[500px] p-4 outline-none"
          value={value}
          onChange={(e)=> setValue(e.target.value)}
          placeholder="enter content here"
          rows={20}
        />
      </div>
    </div>
  );
}

export default Home;
