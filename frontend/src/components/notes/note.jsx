import CreateNote from "./createNotes"
import GetNotes from "./getNotes"
import { useState, useEffect } from "react";

const Note = () => {
    const [notes,setNotes] = useState([]);
    
    const fetchNotes = async()=>{
        try {
            const response = await fetch("http://localhost:3000/api/getNotes");
            const data = await response.json();
            console.log(data);
            setNotes(data.notes);
        } catch (error) {
            console.log(error);
        }
    }
    const deleteNote = async(id)=>{
      try {
        await fetch(`http://localhost:3000/api/deleteNote/${id}`,{
          method:"DELETE"
        })
        fetchNotes();
      } catch (error) {
        console.log(error);
      }
    }
    useEffect(() => {
      fetchNotes()
    }, [])
    

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
      <div className="lg:col-span-4">
        <div className="sticky top-8">
          <CreateNote fetchNotes={fetchNotes} />
        </div>
      </div>
      <div className="lg:col-span-8">
        <div className="bg-white/40 backdrop-blur-xl border border-white/40 rounded-3xl p-1 shadow-2xl shadow-slate-200/50">
          <GetNotes notes={notes} deleteNote={deleteNote} />
        </div>
      </div>
    </div>
  );
};

export default Note;
