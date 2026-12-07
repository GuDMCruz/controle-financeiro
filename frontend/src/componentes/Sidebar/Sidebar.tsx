import Link from "next/link";
import Logout from "@/src/componentes/Logout/logout";
import "./Sidebar.css";
import CotacaoHoje from "../CotacaoHoje/CotacaoHoje";

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <div className="sidebar-logo">
          <div className="sidebar-icone">
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M4 17l5-5 4 4 7-8" />
              <path d="M14 8h6v6" />
            </svg>
          </div>
          <span>Controle Financeiro</span>
        </div>

        <nav className="sidebar-menu">
          <Link href="/" className="sidebar-item sidebar-item-ativo">
            Lançamentos
          </Link>
          <div className="sidebar-sair">
            <Logout />
          </div>
        </nav>
      </div>

      <div className="sidebar-cotacao">
        <CotacaoHoje/>
      </div>
    </aside>
  );
}
