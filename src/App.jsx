import React, { useState } from "react";

function App() {
  const [note, setNote] = useState("");
  const [notes, setNotes] = useState([]);

  // Function to add a new note
  const handleAddNote = () => {
    if (note.trim() === "") return;
    setNotes([...notes, note]);
    setNote("");
  };

  // Function to delete a note by index
  const handleDeleteNote = (index) => {
    const updatedNotes = notes.filter((_, i) => i !== index);
    setNotes(updatedNotes);
  };

  return (
    <div style={{ textAlign: "center", padding: "20px", fontFamily: "Arial" }}>
      <h1> Notes App</h1>

     
      <input type="text"placeholder="Write your note..."value={note} onChange={(e) => setNote(e.target.value)}
        style={{ padding: "10px",width: "250px", borderRadius: "5px", border: "1px solid gray",marginRight: "10px",
        }}/>

    
      <button onClick={handleAddNote}
        style={{  padding: "10px 15px", border: "none", borderRadius: "5px", backgroundColor: "blue", color: "white",cursor: "pointer",
        }} > Add Note </button>

      {/* Notes List */}
      <div style={{ marginTop: "30px" }}>
        {notes.length === 0 ? (
          <p>No notes yet.</p>
        ) : (
          notes.map((n, index) => (
            <div key={index}
              style={{ backgroundColor: "#f5f5f5", margin: "10px auto",width: "300px", padding: "10px", borderRadius: "5px",
                display: "flex", justifyContent: "space-between", alignItems: "center",
              }}>
              <span>{n}</span>
              <button
                onClick={() => handleDeleteNote(index)}
                style={{  backgroundColor: "red", color: "white", border: "none", borderRadius: "5px", cursor: "pointer", padding: "5px 10px",
                }} >  Delete </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default App;