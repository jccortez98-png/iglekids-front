import Layout from "@/components/Layout";
import { api } from "@/lib/api";
import { useEffect, useState } from "react";
import { Bar } from "react-chartjs-2";

// IMPORTS NECESARIOS PARA CHART.JS
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Tooltip,
  Legend
} from "chart.js";

// Registrar módulos obligatorios
ChartJS.register(CategoryScale, LinearScale, BarElement, Tooltip, Legend);

export default function Coordinator() {
  const [porEdad, setPorEdad] = useState<any[]>([]);
  const [porAula, setPorAula] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  async function cargarStats() {
    try {
      const edad = await api("/stats/edad");
      const aula = await api("/stats/aula");

      setPorEdad(edad);
      setPorAula(aula);
    } catch (err) {
      console.error(err);
      alert("Error cargando estadísticas");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    cargarStats();
  }, []);

  // 🎨 Colores pastel
  const pastelColors = [
    "#8ecae6",
    "#219ebc",
    "#ffb703",
    "#fb8500",
    "#90be6d",
    "#577590"
  ];

  const dataEdad = {
    labels: porEdad.map((e) => `${e._id} años`),
    datasets: [
      {
        label: "Niños por edad",
        data: porEdad.map((e) => e.total),
        backgroundColor: pastelColors.slice(0, porEdad.length),
        borderWidth: 1,
      },
    ],
  };

  const dataAula = {
    labels: porAula.map((a) => a._id),
    datasets: [
      {
        label: "Niños por aula",
        data: porAula.map((a) => a.total),
        backgroundColor: pastelColors.slice(0, porAula.length),
        borderWidth: 1,
      },
    ],
  };

  return (
    <Layout>
      <h1>Coordinador de Seguridad</h1>

      {loading ? (
        <p>Cargando estadísticas...</p>
      ) : (
        <div>
          {/* GRÁFICA POR EDAD */}
          <div className="card" style={{ marginBottom: 30 }}>
            <h3>Niños por edad</h3>
            <Bar data={dataEdad} />
          </div>

          {/* GRÁFICA POR AULA */}
          <div className="card">
            <h3>Niños por aula</h3>
            <Bar data={dataAula} />
          </div>
        </div>
      )}
    </Layout>
  );
}
