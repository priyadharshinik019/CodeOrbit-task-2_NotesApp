import { useEffect, useState } from "react";
import axios from "axios";

const API = "http://localhost:5000/api/notes";

function App() {
  const [title, setTitle] = useState("");
  const [notes, setNotes] = useState([]);
  const [editingId, setEditingId] = useState(null);

  // Fetch all notes
  const fetchNotes = async () => {
    try {
      const res = await axios.get(API);
      setNotes(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchNotes();
  }, []);

  // Add or Update Note
  const saveNote = async () => {
    if (title.trim() === "") {
      alert("Please enter a note");
      return;
    }

    try {
      if (editingId) {
        await axios.put(`${API}/${editingId}`, {
          title,
        });
        setEditingId(null);
      } else {
        await axios.post(API, {
          title,
        });
      }

      setTitle("");
      fetchNotes();
    } catch (error) {
      console.log(error);
    }
  };

  // Delete Note
  const deleteNote = async (id) => {
    try {
      await axios.delete(`${API}/${id}`);
      fetchNotes();
    } catch (error) {
      console.log(error);
    }
  };

  // Edit Note
  const editNote = (note) => {
    setTitle(note.title);
    setEditingId(note._id);
  };

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center py-10">
      <div className="bg-white p-6 rounded-lg shadow-lg w-full max-w-xl">

        <h1 className="text-3xl font-bold text-center text-blue-600 mb-6">
          📝 CodeOrbit Notes App
        </h1>

        <div className="flex gap-2">
          <input
            type="text"
            placeholder="Enter note..."
            className="border p-2 rounded w-full"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />

          <button
            onClick={saveNote}
            className="bg-blue-600 text-white px-4 rounded hover:bg-blue-700"
          >
            {editingId ? "Update" : "Add"}
          </button>
        </div>

        <div className="mt-6">
          {notes.length === 0 ? (
            <p className="text-center text-gray-500">
              No notes available.
            </p>
          ) : (
            notes.map((note) => (
              <div
                key={note._id}
                className="flex justify-between items-center border rounded p-3 mb-3"
              >
                <span>{note.title}</span>

                <div className="flex gap-2">
                  <button
                    onClick={() => editNote(note)}
                    className="bg-yellow-500 text-white px-3 py-1 rounded hover:bg-yellow-600"
                  >
                    Edit
                  </button>

                  <button
                    onClick={() => deleteNote(note._id)}
                    className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

      </div>
    </div>
  );
}

export default App;