import { useState } from "react";

const CreateNote = ({ fetchNotes }) => {
  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    await fetch("http://localhost:3000/api/createNote", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        title: title,
        description: desc,
      }),
    });
    setTitle("");
    setDesc("");
    fetchNotes();
  };
  return (
    <div className="bg-white/80 backdrop-blur-lg border border-white rounded-3xl p-8 shadow-xl shadow-slate-200/60">
      <div className="mb-6">
        <h2 className="text-xl font-bold text-slate-800">New Note</h2>
        <p className="text-sm text-slate-500">Add something to your list</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="space-y-2">
          <label className="text-xs font-bold text-slate-400 uppercase tracking-wider ml-1">Title</label>
          <input
            type="text"
            placeholder="What's on your mind?"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full px-4 py-3 rounded-2xl border border-slate-200 bg-slate-50/50 focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 outline-none transition-all duration-200 placeholder:text-slate-300"
          />
        </div>

        <div className="space-y-2">
          <label className="text-xs font-bold text-slate-400 uppercase tracking-wider ml-1">Description</label>
          <textarea
            placeholder="Add some details..."
            value={desc}
            onChange={(e) => setDesc(e.target.value)}
            className="w-full px-4 py-3 rounded-2xl border border-slate-200 bg-slate-50/50 focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 outline-none transition-all duration-200 placeholder:text-slate-300 min-h-[120px] resize-none"
          />
        </div>

        <button
          type="submit"
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-2xl shadow-lg shadow-blue-500/30 hover:shadow-blue-500/40 transform transition-all active:scale-[0.98] focus:ring-4 focus:ring-blue-500/20"
        >
          Create Note
        </button>
      </form>
    </div>
  );
};

export default CreateNote;

