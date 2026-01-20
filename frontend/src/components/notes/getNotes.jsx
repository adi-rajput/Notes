const GetNotes = ({ notes }) => {
  return (
    <div>
      <div>
        <div className="flex bg-amber-500 text-white font-semibold p-3 rounded">
          <div className="w-1/12">No.</div>
          <div className="w-3/12">Title</div>
          <div className="w-4/12">Description</div>
          <div className="w-2/12">Date</div>
        </div>
      </div>
      {notes.length === 0 && <div>No notes available</div>}
      {notes.map((note, index) => {
        return (
          <div
            key={note.id}
            className="flex p-3 border-b hover:bg-gray-100 transition"
          >
            <div className="w-1/12">{index + 1}</div>
            <div className="w-3/12 font-medium">{note.title}</div>
            <div className="w-4/12 text-gray-700">{note.description}</div>
            <div className="w-2/12 text-sm text-gray-500">
              {new Date(note.createdAt).toLocaleDateString()}
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default GetNotes;
