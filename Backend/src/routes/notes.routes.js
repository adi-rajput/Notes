import express from "express"
import { newNote,getNote,deleteNote, updateNote } from "../controller/notes.controller.js";

const noteRouter = express.Router();

noteRouter.post("/createNote", newNote);
noteRouter.get('/getNotes',getNote)
noteRouter.delete('/deleteNote/:id',deleteNote)
noteRouter.put('/update/:id',updateNote)
export default noteRouter