import React, { useState } from "react";

export function NoteForm({ onAgregar }) {
  const [titulo, setTitulo] = useState("");
  const [descripcion, setDescripcion] = useState("");
  const [importante, setImportante] = useState(false);
  const [error, setError] = useState("");

  const handleAgregar = () => {
    // Validación: descripción es obligatoria
    if (!descripcion.trim()) {
      setError("La descripción es obligatoria.");
      return;
    }

    setError("");
    onAgregar({ titulo, descripcion, importante });

    // Limpiar formulario
    setTitulo("");
    setDescripcion("");
    setImportante(false);
  };

  return (
    <div className="note-form">
      <input
        type="text"
        placeholder="Título"
        value={titulo}
        onChange={(e) => setTitulo(e.target.value)}
        className="form-control"
      />
      <input
        type="text"
        placeholder="Descripción *"
        value={descripcion}
        onChange={(e) => setDescripcion(e.target.value)}
        className="form-control"
      />
      <label className="important-label">
        <input
          type="checkbox"
          checked={importante}
          onChange={(e) => setImportante(e.target.checked)}
        />
        &nbsp;Importante
      </label>
      <button onClick={handleAgregar} className="btn-agregar">
        AGREGAR
      </button>
      {error && <p className="note-error">{error}</p>}
    </div>
  );
}