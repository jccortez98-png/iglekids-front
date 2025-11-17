import { useRouter } from "next/router";
import Layout from "@/components/Layout";
import { api } from "@/lib/api";
import { useEffect, useState } from "react";

interface Alumno {
  _id: string;
  nombre: string;
  code: string;
  edad: number;
  aula: string;
  contacto: string;
}

interface Aula {
  _id: string;
  nombre: string;
}

export default function MaestroAula() {
  const router = useRouter();
  const { aula } = router.query;

  function convertirFormato(texto: any) {
    const partes = texto.split('-');
    const primeraParte = partes[0].charAt(0).toUpperCase() + partes[0].slice(1);
    return `${primeraParte} ${partes[1]}`;
  }


  function aKebabConNumero(texto: any) {
    if (typeof texto !== "string") return "";
    const limpio = texto.trim().replace(/\s+/g, " "); // normaliza espacios
    const [palabra, numero] = limpio.split(" ");

    if (!palabra || !numero || isNaN(Number(numero))) return "";

    return `${palabra.toLowerCase()}-${Number(numero)}`;
  }


  const [alumnos, setAlumnos] = useState<Alumno[]>([]);
  const [aulas, setAulas] = useState<Aula[]>([]);
  const [aulaSeleccionada, setAulaSeleccionada] = useState("");

  const [loading, setLoading] = useState(true);

  const [qrCodeValue, setQrCodeValue] = useState("");
  const [scanning, setScanning] = useState(false);

  // -----------------------------------------------------------
  // Cargar aulas disponibles
  // -----------------------------------------------------------
  async function cargarAulas() {
    try {
      const res = await api("/aulas");
      setAulas(res);

      // si no hay aula seleccionada, usar la de la URL
      if (aula && !aulaSeleccionada) {
        setAulaSeleccionada(aula as string);
      }
    } catch (err) {
      console.error(err);
      alert("Error cargando aulas");
    }
  }

  // -----------------------------------------------------------
  // Cargar alumnos del aula seleccionada
  // -----------------------------------------------------------
  async function cargarAlumnos() {
    try {
      const lista = await api("/alumnos");
      const filtrados = lista.filter((a: Alumno) => a.aula === convertirFormato(aula));
      setAlumnos(filtrados);
    } catch (err) {
      console.error(err);
      alert("Error al cargar alumnos");
    } finally {
      setLoading(false);
    }
  }

  // -----------------------------------------------------------
  // Registrar asistencia (simulación QR)
  // -----------------------------------------------------------
  async function registrarAsistencia() {
    if (!qrCodeValue) return alert("Ingrese o escanee un código QR");

    setScanning(true);

    try {
      const res = await api("/asistencias/scan", {
        method: "POST",
        body: JSON.stringify({ code: qrCodeValue }),
      });

      alert(`Asistencia registrada para ${res.alumno.nombre}`);
      setQrCodeValue("");

      cargarAlumnos();
    } catch (err) {
      console.error(err);
      alert("Código inválido o alumno no encontrado");
    } finally {
      setScanning(false);
    }
  }

  // -----------------------------------------------------------
  // Exportar CSV
  // -----------------------------------------------------------
  function exportarCSV() {
    if (alumnos.length === 0) return;

    const rows = [
      ["Nombre", "Código", "Edad", "Aula", "Contacto"],
      ...alumnos.map((a) => [
        a.nombre,
        a.code,
        a.edad,
        a.aula,
        a.contacto || "",
      ]),
    ];

    const csvContent =
      "data:text/csv;charset=utf-8," +
      rows.map((e) => e.join(",")).join("\n");

    const link = document.createElement("a");
    link.href = encodeURI(csvContent);
    link.download = `alumnos_aula_${aula}.csv`;
    link.click();
  }

  // -----------------------------------------------------------
  // Navegar entre aulas
  // -----------------------------------------------------------
  function cambiarAula() {
    if (!aulaSeleccionada) return;
    router.push(`/maestro/${aKebabConNumero(aulaSeleccionada)}`);
  }

  // -----------------------------------------------------------
  // Cargar datos
  // -----------------------------------------------------------
  useEffect(() => {
    cargarAulas();
  }, []);

  useEffect(() => {
    if (aula) {
      setAulaSeleccionada(aula as string);
      cargarAlumnos();
    }
  }, [aula]);

  // -----------------------------------------------------------
  // Render
  // -----------------------------------------------------------
  return (
    <Layout>
      <h1>Maestro - Aula {aula}</h1>

      {/* SELECTOR DE AULAS */}
      <div className="card" style={{ marginBottom: 20 }}>
        <h3>Seleccionar aula</h3>

        <select
          value={aulaSeleccionada}
          onChange={(e) => setAulaSeleccionada(e.target.value)}
          style={{ width: "100%", marginBottom: 10 }}
        >
          <option value="">Seleccione un aula</option>
          {aulas.map((a) => (
            <option key={a._id} value={a.nombre}>
              {a.nombre}
            </option>
          ))}
        </select>

        <button className="btn" onClick={cambiarAula}>
          Ir a aula
        </button>
      </div>

      {/* ESCANEO QR (simulado) */}
      <div className="card" style={{ marginBottom: 20 }}>
        <h3>Registrar asistencia (Simulación QR)</h3>

        <input
          type="text"
          placeholder="Ingrese código del QR del niño"
          value={qrCodeValue}
          onChange={(e) => setQrCodeValue(e.target.value)}
          style={{ width: "100%", marginBottom: 10 }}
        />

        <button className="btn" onClick={registrarAsistencia} disabled={scanning}>
          {scanning ? "Registrando..." : "Registrar asistencia"}
        </button>
      </div>

      {/* LISTADO ALUMNOS */}
      <div className="card">
        <h3>Listado de alumnos</h3>

        {loading ? (
          <p>Cargando...</p>
        ) : alumnos.length === 0 ? (
          <p>No hay alumnos registrados en este aula.</p>
        ) : (
          <>
            <table className="table">
              <thead>
                <tr>
                  <th>Nombre</th>
                  <th>Código</th>
                  <th>Edad</th>
                  <th>Contacto</th>
                </tr>
              </thead>

              <tbody>
                {alumnos.map((a) => (
                  <tr key={a._id}>
                    <td>{a.nombre}</td>
                    <td>{a.code}</td>
                    <td>{a.edad}</td>
                    <td>{a.contacto || "-"}</td>
                  </tr>
                ))}
              </tbody>
            </table>

            <button className="btn" style={{ marginTop: 10 }} onClick={exportarCSV}>
              Exportar CSV
            </button>
          </>
        )}
      </div>
    </Layout>
  );
}
