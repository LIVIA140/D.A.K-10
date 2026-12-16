import { ProgressBar } from "react-bootstrap";
import { evaluarPassword, NIVELES, requisitosPassword } from "../utilidades/validaciones";

export default function MedidorContrasena({ password }) {
  if (!password) return null;
  const n = NIVELES[evaluarPassword(password).nivel];

  return (
    <div className="mt-2">
      <ProgressBar now={n.porcentaje} variant={n.variante} style={{ height: 8 }} />
      <small className={`text-${n.variante}`}>
        Seguridad: <strong>{n.texto}</strong>
      </small>
      <ul className="small mb-0 ps-3" style={{ listStyle: "none" }}>
        {requisitosPassword(password).map((r) => (
          <li key={r.texto} style={{ color: r.ok ? "#198754" : "#6c757d" }}>
            {r.ok ? "✓" : "•"} {r.texto}
          </li>
        ))}
      </ul>
    </div>
  );
}
