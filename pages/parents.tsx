import Layout from "@/components/Layout";
import { api } from "@/lib/api";
import { useEffect, useState } from "react";
import QRCard from "@/components/QRCard";
import Card from "@/components/Card";

interface Alumno {
  _id: string;
  nombre: string;
  edad: number;
  aula: string;
  contacto: string;
  code: string;
  qr: string;
}

export default function Parents() {
  const [alumnos, setAlumnos] = useState<Alumno[]>([]);
  const [loading, setLoading] = useState(true);

  const [modalOpen, setModalOpen] = useState(false);
  const [editData, setEditData] = useState<Alumno | null>(null);

  // FORM
  const [form, setForm] = useState({
    nombre: "",
    edad: "",
    aula: "",
    contacto: ""
  });

  // -----------------------------------------------------------
  // Cargar alumnos
  // -----------------------------------------------------------
  async function cargarAlumnos() {
    try {
      const data = await api("/alumnos");
      setAlumnos(data);
    } catch (err) {
      console.error(err);
      alert("Error al cargar los hijos.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    cargarAlumnos();
  }, []);

  // -----------------------------------------------------------
  // Abrir modal para crear o editar
  // -----------------------------------------------------------
  function abrirModal(alumno?: Alumno) {
    if (alumno) {
      setEditData(alumno);
      setForm({
        nombre: alumno.nombre,
        edad: alumno.edad.toString(),
        aula: alumno.aula,
        contacto: alumno.contacto || ""
      });
    } else {
      setEditData(null);
      setForm({ nombre: "", edad: "", aula: "", contacto: "" });
    }

    setModalOpen(true);
  }

  function cerrarModal() {
    setModalOpen(false);
  }

  // -----------------------------------------------------------
  // Guardar alumno (crear o editar)
  // -----------------------------------------------------------
  async function guardar() {
    if (!form.nombre || !form.edad || !form.aula)
      return alert("Todos los campos obligatorios deben completarse");

    const dto = {
      nombre: form.nombre,
      edad: parseInt(form.edad),
      aula: form.aula,
      contacto: form.contacto,
    };

    try {
      if (editData) {
        // EDITAR
        await api(`/alumnos/${editData._id}`, {
          method: "PUT",
          body: JSON.stringify(dto),
        });
      } else {
        // CREAR
        await api("/alumnos", {
          method: "POST",
          body: JSON.stringify(dto),
        });
      }

      cerrarModal();
      cargarAlumnos();

    } catch (err) {
      console.error(err);
      alert("Error al guardar.");
    }
  }

  // -----------------------------------------------------------
  // Render
  // -----------------------------------------------------------
  return (
    <Layout>
      <h1>Padres de Familia</h1>

      {/* Botón crear */}
      <button className="btn" style={{ marginBottom: 20 }} onClick={() => abrirModal()}>
        + Agregar Hijo
      </button>

      {/* Lista de hijos */}
      {loading ? (
        <p>Cargando...</p>
      ) : alumnos.length === 0 ? (
        <p>No hay hijos registrados.</p>
      ) : (
        <div className="grid" style={{ gap: 20, gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))" }}>
          {alumnos.map((a) => (
            <Card
              key={a._id}
              title={a.nombre}
              footer={
                <button className="btn" onClick={() => abrirModal(a)}>
                  Editar
                </button>
              }
            >
              <p><strong>Edad:</strong> {a.edad}</p>
              <p><strong>Aula:</strong> {a.aula}</p>
              <p><strong>Contacto:</strong> {a.contacto || "-"}</p>

              <QRCard name={a.nombre} code={a.code} qr={a.qr} />
            </Card>
          ))}
        </div>
      )}

      {/* MODAL CREAR/EDITAR */}
      {modalOpen && (
        <div className="modalOverlay">
          <div className="modal">
            <h3>{editData ? "Editar información" : "Agregar hijo"}</h3>

            <label>Nombre</label>
            <input
              value={form.nombre}
              onChange={(e) => setForm({ ...form, nombre: e.target.value })}
            />

            <label>Edad</label>
            <input
              type="number"
              value={form.edad}
              onChange={(e) => setForm({ ...form, edad: e.target.value })}
            />

            <label>Aula</label>
            <input
              value={form.aula}
              onChange={(e) => setForm({ ...form, aula: e.target.value })}
            />

            <label>Contacto</label>
            <input
              value={form.contacto}
              onChange={(e) => setForm({ ...form, contacto: e.target.value })}
            />

            <div style={{ marginTop: 20 }}>
              <button className="btn" onClick={guardar}>
                Guardar
              </button>
              <button className="btn btn-secondary" onClick={cerrarModal} style={{ marginLeft: 10 }}>
                Cancelar
              </button>
            </div>
          </div>
        </div>
      )}

      <style jsx>{`
        .modalOverlay {
          position: fixed;
          inset: 0;
          background: rgba(0,0,0,0.5);
          display: flex;
          justify-content: center;
          align-items: center;
          z-index: 999;
        }
        .modal {
          background: white;
          padding: 20px;
          width: 320px;
          border-radius: 8px;
        }
        .modal input {
          width: 100%;
          margin-bottom: 10px;
          padding: 8px;
        }
      `}</style>
    </Layout>
  );
}
