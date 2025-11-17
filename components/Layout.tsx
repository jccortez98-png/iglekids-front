// components/Layout.tsx
import Sidebar from "./Sidebar";
import Topbar from "./Topbar";

export default function Layout({ children }: any) {
  return (
    <div className="layout">
      <Sidebar />
      <div className="main">
        <Topbar />
        <div className="page-content">
          {children}
        </div>
      </div>
    </div>
  );
}
