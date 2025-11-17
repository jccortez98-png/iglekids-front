import { useState } from "react";
import Cookies from "js-cookie";
import { api } from "@/lib/api";
import { useRouter } from "next/router";

export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const router = useRouter();

  async function handleLogin(e: any) {
    e.preventDefault();
    try {
      const res = await api("/auth/login", {
        method: "POST",
        body: JSON.stringify({ username, password }),
      });

      Cookies.set("token", res.token);
      router.push("/noticias");

    } catch (err) {
      alert("Credenciales inválidas");
    }
  }

  return (
    <div className="login-container">
      <form onSubmit={handleLogin} className="login-box">
        
        <div className="login-logo">
          <img src="/assets/logo.png" alt="IgleKids" />
        </div>

        <h2>Bienvenido</h2>
        <p className="login-subtitle">Accede al panel de IgleKids</p>

        <input
          type="text"
          placeholder="Usuario"
          value={username}
          onChange={e => setUsername(e.target.value)}
          required
        />

        <input
          type="password"
          placeholder="Contraseña"
          value={password}
          onChange={e => setPassword(e.target.value)}
          required
        />

        <button type="submit" className="login-btn">
          Ingresar
        </button>
      </form>
    </div>
  );
}
