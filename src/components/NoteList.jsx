import React, { useState, useEffect } from "react";
import { v4 as uuid_v4 } from "uuid";
import { NoteForm } from "./NoteForm";
import { NoteCard } from "./NoteCard";

const CLAVE = "sticky-notes-app";

export function NoteList() {
  const [notas, setNotas] = useState([]);

  // Cargar notas desde localStorage al iniciar
  useEffect(() => {
    try {
      const notasGuardadas = JSON.parse(localStorage.getItem(CLAVE));
      if (notasGuardadas && Array.isArray(notasGuardadas)) {
        setNotas(notasGuardadas);
      }
    } catch (error) {
      console.error("Error al leer localStorage:", error);
      setNotas([]);
    }
  }, []);

  // Guardar notas en localStorage cada vez que cambian
  useEffect(() => {
    localStorage.setItem(CLAVE, JSON.stringify(notas));
  }, [notas]);

  const agregarNota = ({ titulo, descripcion, importante }) => {
    const nuevaNota = {
      id: uuid_v4(),
      titulo: titulo.trim(),
      descripcion: descripcion.trim(),
      importante,
    };
    setNotas((notasAnteriores) => [...notasAnteriores, nuevaNota]);
  };

  const eliminarNota = (id) => {
    setNotas((notasAnteriores) =>
      notasAnteriores.filter((nota) => nota.id !== id)
    );
  };

  return (
    <div className="app-container">
      <h1 className="app-title">Post It Simulator!</h1>
      <NoteForm onAgregar={agregarNota} />
      <div className="notes-grid">
        {notas.map((nota) => (
          <NoteCard
            key={nota.id}
            id={nota.id}
            titulo={nota.titulo}
            descripcion={nota.descripcion}
            importante={nota.importante}
            onEliminar={eliminarNota}
          />
        ))}
      </div>
    </div>
  );
}