import Layout from "@/components/Layout";
import Card from "@/components/Card";
import { api } from "@/lib/api";
import { useEffect, useState } from "react";

interface Noticia {
  _id: string;
  titulo: string;
  contenido: string;
  createdAt: string;
}

export default function Noticias() {
  const [noticias, setNoticias] = useState<Noticia[]>([]);
  const [loading, setLoading] = useState(true);

  // form fields
  const [titulo, setTitulo] = useState("");
  const [contenido, setContenido] = useState("");
  const [creating, setCreating] = useState(false);

  async function getNoticias() {
    try {
      const data = await api("/noticias");
      setNoticias(data);
    } catch (err) {
      console.error("Error al cargar noticias", err);
      alert("No se pudieron cargar las noticias");
    } finally {
      setLoading(false);
    }
  }

  async function crearNoticia(e: any) {
    e.preventDefault();
    setCreating(true);

    try {
      await api("/noticias", {
        method: "POST",
        body: JSON.stringify({ titulo, contenido }),
      });

      // limpiar campos
      setTitulo("");
      setContenido("");

      // recargar lista
      getNoticias();
    } catch (err) {
      console.error(err);
      alert("Error al crear noticia");
    } finally {
      setCreating(false);
    }
  }

  useEffect(() => {
    getNoticias();
  }, []);

  return (
    <Layout>
      <h1>Noticias</h1>

      {/* FORMULARIO PARA CREAR */}
      <div className="card" style={{ marginBottom: 20 }}>
        <h3 style={{ marginBottom: 10 }}>Crear nueva noticia</h3>

        <form onSubmit={crearNoticia}>
          <input
            type="text"
            placeholder="Título"
            value={titulo}
            onChange={(e) => setTitulo(e.target.value)}
            required
            style={{ width: "100%", marginBottom: 10 }}
          />

          <textarea
            placeholder="Contenido"
            value={contenido}
            onChange={(e) => setContenido(e.target.value)}
            required
            rows={4}
            style={{ width: "100%", marginBottom: 10 }}
          />

          <button type="submit" className="btn" disabled={creating}>
            {creating ? "Creando..." : "Crear Noticia"}
          </button>
        </form>
      </div>

      {/* LISTA DE NOTICIAS */}
      {loading ? (
        <p>Cargando noticias...</p>
      ) : noticias.length === 0 ? (
        <p>No hay noticias aún.</p>
      ) : (
        <div className="grid">
          {noticias.map((n) => (
            <Card
              key={n._id}
              title={n.titulo}
              footer={<small>{new Date(n.createdAt).toLocaleString()}</small>}
            >
              <p>{n.contenido}</p>
            </Card>
          ))}
        </div>
      )}
    </Layout>
  );
}
