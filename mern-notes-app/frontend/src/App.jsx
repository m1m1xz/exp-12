import { useEffect, useState } from "react";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

function App() {
  const [notes, setNotes] = useState([]);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [message, setMessage] = useState("");

  // Get notes from the backend
  const getNotes = async () => {
    try {
      const response = await fetch(`${API_URL}/api/notes`);
      if (!response.ok) {
        throw new Error("Unable to load notes");
      }
      const data = await response.json();
      setNotes(data);
    } catch (error) {
      setMessage("Could not connect to the server. Please try again.");
    }
  };

  useEffect(() => {
    getNotes();
  }, []);

  // Send a new note to the backend
  const addNote = async (event) => {
    event.preventDefault();

    if (!title.trim() || !content.trim()) {
      setMessage("Please enter both a title and note.");
      return;
    }

    try {
      const response = await fetch(`${API_URL}/api/notes`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, content })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Could not add note");
      }

      setNotes([data, ...notes]);
      setTitle("");
      setContent("");
      setMessage("Note added successfully.");
    } catch (error) {
      setMessage(error.message);
    }
  };

  // Delete a note
  const deleteNote = async (id) => {
    try {
      const response = await fetch(`${API_URL}/api/notes/${id}`, {
        method: "DELETE"
      });

      if (!response.ok) {
        throw new Error("Could not delete note");
      }

      setNotes(notes.filter((note) => note._id !== id));
      setMessage("Note deleted.");
    } catch (error) {
      setMessage(error.message);
    }
  };

  return (
    <main className="container">
      <header>
        <h1>My Notes</h1>
        <p>A simple place to save your thoughts.</p>
      </header>

      <section className="form-section">
        <h2>Add a New Note</h2>

        <form onSubmit={addNote}>
          <input
            type="text"
            placeholder="Note title"
            value={title}
            onChange={(event) => setTitle(event.target.value)}
          />

          <textarea
            placeholder="Write your note here..."
            value={content}
            onChange={(event) => setContent(event.target.value)}
            rows="5"
          />

          <button type="submit">Add Note</button>
        </form>

        {message && <p className="message">{message}</p>}
      </section>

      <section className="notes-section">
        <h2>Your Notes ({notes.length})</h2>

        {notes.length === 0 ? (
          <p className="empty">No notes yet. Add your first note above.</p>
        ) : (
          <div className="notes-list">
            {notes.map((note) => (
              <article className="note-card" key={note._id}>
                <div>
                  <h3>{note.title}</h3>
                  <p>{note.content}</p>
                  <small>
                    {new Date(note.createdAt).toLocaleString()}
                  </small>
                </div>

                <button
                  className="delete-button"
                  onClick={() => deleteNote(note._id)}
                >
                  Delete
                </button>
              </article>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}

export default App;
