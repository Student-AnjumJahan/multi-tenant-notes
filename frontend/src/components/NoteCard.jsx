function NoteCard({ note, onDelete }) {
  return (
    <div className="flex justify-between items-center border p-3 rounded shadow-sm bg-white">
      <span>{note.content}</span>
      <button
        onClick={() => onDelete(note._id)}
        className="text-red-500 hover:underline"
      >
        Delete
      </button>
    </div>
  );
}

export default NoteCard;
