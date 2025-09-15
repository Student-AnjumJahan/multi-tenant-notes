import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

function DashboardPage() {
  const { token, logout, user } = useAuth();
  const [notes, setNotes] = useState([]);
  const [newNote, setNewNote] = useState("");
  const [error, setError] = useState(null);

  const navigate = useNavigate();
  const API_URL = import.meta.env.VITE_API_URL; // ✅ use env variable

  const fetchNotes = async () => {
    try {
      const res = await fetch(`${API_URL}/api/notes`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message);
      setNotes(data);
    } catch (err) {
      setError(err.message);
    }
  };

  const addNote = async () => {
    if (!newNote) return;
    try {
      const res = await fetch(`${API_URL}/api/notes`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ content: newNote }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message);
      setNotes([...notes, data]);
      setNewNote("");
    } catch (err) {
      setError(err.message);
    }
  };

  const deleteNote = async (id) => {
    try {
      const res = await fetch(`${API_URL}/api/notes/${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.ok) {
        setNotes(notes.filter((note) => note._id !== id));
      }
    } catch (err) {
      setError(err.message);
    }
  };

  useEffect(() => {
    fetchNotes();
  }, []);

  return (
    <div className="p-6">
      <div className="flex justify-between mb-4">
        <h1 className="text-2xl font-bold">Welcome {user?.email}</h1>
        <button
          onClick={() => {
            logout();
            navigate("/login");
          }}
          className="bg-red-500 text-white px-4 py-2 rounded"
        >
          Logout
        </button>
      </div>

      {error && <p className="text-red-500 mb-2">{error}</p>}

      <div className="flex mb-4">
        <input
          value={newNote}
          onChange={(e) => setNewNote(e.target.value)}
          placeholder="Write a note..."
          className="flex-1 border p-2 rounded mr-2"
        />
        <button
          onClick={addNote}
          className="bg-blue-500 text-white px-4 py-2 rounded"
        >
          Add
        </button>
      </div>

      <ul className="space-y-2">
        {notes.map((note) => (
          <li
            key={note._id}
            className="flex justify-between items-center border p-2 rounded"
          >
            <span>{note.content}</span>
            <button
              onClick={() => deleteNote(note._id)}
              className="text-red-500 hover:underline"
            >
              Delete
            </button>
          </li>
        ))}
      </ul>

      {notes.length >= 3 && (
        <div className="mt-4 p-3 bg-yellow-100 border rounded">
          <p>
            You’ve reached the Free Plan limit (3 notes).{" "}
            <span
              onClick={() => navigate("/upgrade")}
              className="text-blue-500 cursor-pointer"
            >
              Upgrade to Pro
            </span>
          </p>
        </div>
      )}
    </div>
  );
}

export default DashboardPage;
