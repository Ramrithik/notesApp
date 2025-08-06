import { useEffect, useState } from 'react';
import axios from 'axios';

const NoteApp = () => {
  const [notes, setNotes] = useState([]);
  const [note, setNote] = useState({ title: '', content: '' });

  useEffect(() => {
    axios.get('http://localhost:5000/api/notes').then(res => setNotes(res.data));
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const res = await axios.post('http://localhost:5000/api/notes', note);
    setNotes([...notes, res.data]);
    setNote({ title: '', content: '' });
  };

  const handleDelete = async (id) => {
    await axios.delete(`http://localhost:5000/api/notes/${id}`);
    setNotes(notes.filter(n => n._id !== id));
  };

  return (
    <div>
      <h2>Note App</h2>
      <form onSubmit={handleSubmit}>
        <input value={note.title} onChange={e => setNote({ ...note, title: e.target.value })} placeholder="Title" />
        <input value={note.content} onChange={e => setNote({ ...note, content: e.target.value })} placeholder="Content" />
        <button>Add Note</button>
      </form>
      <ul>
        {notes.map(n => (
          <li key={n._id}>
            {n.title}: {n.content}
            <button onClick={() => handleDelete(n._id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default NoteApp;
