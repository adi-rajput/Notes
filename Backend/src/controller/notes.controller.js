import Notes from "../models/notes.model.js";

export const newNote = async (req, res) => {
  try {
    const { title, description } = req.body;
    if (!title || !description) {
      return res.status(400).json({
        message: "Title and description required",
      });
    }
    const Note = await Notes.create({
      title: title,
      description: description,
    });

    return res.status(201).json({
      message: "Notes created successfully",
      note: Note,
    });
  } catch (error) {
    console.log("Error in creating the note", error);
    return res.status(500).json({
      message: "internal server error",
    });
  }
};

export const getNote = async (req, res) => {
  try {
    const notes = await Notes.find();
    return res.status(200).json({
      message: "All notes are here",
      notes,
    });
  } catch (error) {
    console.log(error);
  }
};

export const deleteNote = async (req, res) => {
  try {
    const { id } = req.params;
    const deletedNote = await Notes.findByIdAndDelete(id);

    if (!deletedNote) {
      return res.status(404).json({
        message: "Note not found",
      });
    }

    return res.status(200).json({
      message: "Note deleted successfully",
      note: deletedNote,
    });
  } catch (error) {
    console.log(error);
  }
};

export const updateNote = async (req, res) => {
  try {
    const { title, description } = req.body;
    const { id } = req.params;
    if (!title && !description) {
      return res.status(400).json({
        message: "At least one field is required to update",
      });
    }

    const updateData = {};
    if (title) updateData.title = title;
    if (description) updateData.description = description;
    const note = await Notes.findByIdAndUpdate(id, updateData, { new: true });
    return res.status(200).json({
      message:"Updated",
      updateData
    })
  } catch (error) {
    console.log(error);
  }
};
