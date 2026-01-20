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
    useEffect(() => {
      fetchNotes()
    }, [])
    

  return (
    <div>
       <CreateNote fetchNotes={fetchNotes}/>
       <GetNotes notes={notes}/>
    </div>
  )
}

export default Note