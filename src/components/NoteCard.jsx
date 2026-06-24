import React from "react";

export function NoteCard({ id, titulo, descripcion, importante, onEliminar }) {
  return (
    <div
      className="note-card"
      style={{ backgroundColor: importante ? "#e74c3c" : "#f9ca24" }}
    >
      <button className="note-delete-btn" onClick={() => onEliminar(id)}>
        X
      </button>
      <h5 className="note-title">{titulo || "Sin título"}</h5>
      <p className="note-desc">{descripcion}</p>
    </div>
  );
}