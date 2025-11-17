import Layout from "@/components/Layout";
import { api } from "@/lib/api";
import { useEffect, useState } from "react";

interface HorarioItem {
  hora: string;
  actividad: string;
}

interface Horario {
  aula: string;
  dia: string;
  items: HorarioItem[];
}

export default function Schedule() {
  const [aula, setAula] = useState("Aula 1"); // Aula predeterminada
  const [horario, setHorario] = useState<Horario | null>(null);
  const [loading, setLoading] = useState(true);

  async function cargarHorario() {
    setLoading(true);
    try {
      const data = await api(`/horarios/${aula}`);
      setHorario(data[0]);
    } catch (error) {
      console.error(error);
      alert("No se pudo cargar el horario");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    cargarHorario();
  }, [aula]);

  return (
    <Layout>
      <h1>Horario Aula</h1>

      {/* Selector de aula */}
      <div className="card" style={{ marginBottom: 20 }}>
        <label><strong>Seleccionar Aula:</strong></label>
        <select
          value={aula}
          onChange={(e) => setAula(e.target.value)}
          style={{ width: "100%", padding: 10, marginTop: 10 }}
        >
          <option value="Aula 1">Aula 1</option>
          <option value="Aula 2">Aula 2</option>
          <option value="Aula 3">Aula 3</option>
          <option value="Aula 4">Aula 4</option>
          <option value="Aula 5">Aula 5</option>
          {/* Puedes añadir más aulas si lo necesitas */}
        </select>
      </div>

      {/* Horario */}
      <div className="card">
        {loading ? (
          <p>Cargando horario...</p>
        ) : !horario ? (
          <p>No hay horario registrado para este aula.</p>
        ) : (
          <>
            <h3>{horario.aula} - {horario.dia}</h3>

            <table className="table">
              <thead>
                <tr>
                  <th>Hora</th>
                  <th>Actividad</th>
                </tr>
              </thead>

              <tbody>
                {horario.items?.map((item, idx) => (
                  <tr key={idx}>
                    <td>{item.hora}</td>
                    <td>{item.actividad}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </>
        )}
      </div>
    </Layout>
  );
}
