import { useState, useEffect } from "react";

const UpdateNoteModal = ({ note, closeModal, refreshNotes }) => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  useEffect(() => {
    if (note) {
      setTitle(note.title);
      setDescription(note.description);
    }
  }, [note]);

  const handleUpdate = async () => {
    try {
      await fetch(`http://localhost:3000/api/update/${note._id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, description }),
      });

      refreshNotes();
      closeModal();
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex justify-center items-center z-50">
      <div className="bg-white rounded-2xl p-6 w-[420px] shadow-xl border border-slate-200">
        <h2 className="text-lg font-bold mb-4 text-slate-900">
          Update Note
        </h2>

        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="border border-slate-200 p-3 w-full mb-3 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
          placeholder="Title"
        />

        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="border border-slate-200 p-3 w-full mb-4 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
          placeholder="Description"
          rows={4}
        />

        <div className="flex justify-end gap-3">
          <button
            onClick={closeModal}
            className="px-4 py-2 rounded-lg border text-slate-600 hover:bg-slate-50"
          >
            Cancel
          </button>

          <button
            onClick={handleUpdate}
            className="px-5 py-2 rounded-lg bg-blue-600 text-white font-semibold hover:bg-blue-700 transition"
          >
            Save Changes
          </button>
        </div>
      </div>
    </div>
  );
};

export default UpdateNoteModal;
