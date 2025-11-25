import { useEffect } from "react";
import "./Alerta.css";

function Alerta({ texto, tipo }) {
  if (!texto) return null;

  const icones = new Map([
    [
      "success",
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="16"
        height="16"
        fill="currentColor"
        className="bi bi-check-circle-fill me-3"
        viewBox="0 0 16 16"
      >
        <path d="M16 8A8 8 0 1 1 0 8a8 8 0 0 1 16 0m-3.97-3.03a.75.75 0 0 0-1.08.022L7.477 9.417 5.384 7.323a.75.75 0 0 0-1.06 1.06L6.97 11.03a.75.75 0 0 0 1.079-.02l3.992-4.99a.75.75 0 0 0-.01-1.05z" />
      </svg>,
    ],
    [
      "danger",
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="16"
        height="16"
        fill="currentColor"
        className="bi bi-exclamation-circle me-3"
        viewBox="0 0 16 16"
      >
        <path d="M8 15A7 7 0 1 1 8 1a7 7 0 0 1 0 14m0 1A8 8 0 1 0 8 0a8 8 0 0 0 0 16" />
        <path d="M7.002 11a1 1 0 1 1 2 0 1 1 0 0 1-2 0M7.1 4.995a.905.905 0 1 1 1.8 0l-.35 3.507a.552.552 0 0 1-1.1 0z" />
      </svg>,
    ],
  ]);

    return (
      <div
        className={`alert alert-${tipo} fade show mt-3 mensagemAlerta`}
        role="alert"
        style={{
          border: `3px solid
            ${tipo} === "success" ? "#28a745" : "#dc3545"
          }`,
          backgroundColor: `${tipo} === "success" ? "#d4edda" : "#f8d7da"
          }`,
          color: `${tipo} === "success" ? "#155724" : "#721c24"}`,
        }}
      >
        {icones.get(tipo)}
        {texto}
      </div>
    );
  }

export default Alerta;
