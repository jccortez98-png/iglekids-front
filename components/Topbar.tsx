import Cookies from "js-cookie";
import { useRouter } from "next/router";

export default function Topbar() {
  const router = useRouter();

  function logout() {
    Cookies.remove("token");
    router.replace("/login");
  }

  return (
    <header className="topbar">
      <div className="user-area">
        <span>Superusuario</span>
        {/* <button onClick={logout} className="logout-btn">Salir</button> */}
      </div>
    </header>
  );
}
