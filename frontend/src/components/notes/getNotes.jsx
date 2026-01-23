const GetNotes = ({ notes, deleteNote, onUpdate }) => {
  return (
    <div className="overflow-hidden rounded-[22px] border border-slate-200">
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-800 text-white/90">
              <th className="px-6 py-5 text-sm font-bold uppercase tracking-widest w-20">
                #
              </th>
              <th className="px-6 py-5 text-sm font-bold uppercase tracking-widest">
                Note Details
              </th>
              <th className="px-6 py-5 text-sm font-bold uppercase tracking-widest w-40">
                Created
              </th>
              <th className="px-6 py-5 text-sm font-bold uppercase tracking-widest text-right w-32">
                Action
              </th>
              <th className="px-6 py-5 text-sm font-bold uppercase tracking-widest text-right w-32">
                Update
              </th>
            </tr>
          </thead>

          <tbody className="divide-y divide-slate-100 bg-white/60">
            {notes.length === 0 ? (
              <tr>
                <td colSpan="5" className="px-6 py-16 text-center">
                  <div className="flex flex-col items-center justify-center space-y-4">
                    <div className="w-14 h-14 bg-slate-100 rounded-full flex items-center justify-center text-slate-300">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-7 w-7"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                        />
                      </svg>
                    </div>

                    <p className="text-slate-400 font-medium tracking-tight text-sm">
                      No notes yet. Start by creating one!
                    </p>
                  </div>
                </td>
              </tr>
            ) : (
              notes.map((note, index) => (
                <tr
                  key={note._id}
                  className="group hover:bg-blue-50/30 transition-all duration-200"
                >
                  {/* Index */}
                  <td className="px-6 py-6 text-slate-400 font-mono text-sm">
                    {String(index + 1).padStart(2, "0")}
                  </td>

                  {/* Note Details */}
                  <td className="px-6 py-6">
                    <div className="flex flex-col">
                      <span className="text-slate-900 font-bold text-lg group-hover:text-blue-600 transition-colors">
                        {note.title}
                      </span>
                      <span className="text-slate-500 mt-1 text-sm max-w-md line-clamp-2">
                        {note.description}
                      </span>
                    </div>
                  </td>

                  {/* Created */}
                  <td className="px-6 py-6">
                    <span className="text-slate-400 text-sm font-medium">
                      {new Date(note.createdAt).toLocaleDateString(undefined, {
                        month: "short",
                        day: "numeric",
                        year: "numeric",
                      })}
                    </span>
                  </td>

                  {/* Delete */}
                  <td className="px-6 py-6 text-right">
                    <button
                      onClick={() => deleteNote(note._id)}
                      className="inline-flex items-center justify-center px-4 py-2 bg-rose-50 text-rose-600 text-sm font-bold rounded-xl border border-rose-100 hover:bg-rose-600 hover:text-white hover:border-rose-600 focus:ring-4 focus:ring-rose-500/20 transition-all active:scale-[0.95]"
                    >
                      Delete
                    </button>
                  </td>

                  {/* Update */}
                  <td className="px-6 py-6 text-right">
                    <button
                      onClick={() => onUpdate(note)}
                      className="inline-flex items-center justify-center px-4 py-2 bg-blue-50 text-blue-600 text-sm font-bold rounded-xl border border-blue-100 hover:bg-blue-600 hover:text-white hover:border-blue-600 focus:ring-4 focus:ring-blue-500/20 transition-all active:scale-[0.95]"
                    >
                      Update
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default GetNotes;
