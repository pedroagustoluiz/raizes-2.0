import { Bell, Menu, ShoppingCart, X } from "lucide-react";
import { useState } from "react";
import logo from "/mainLogo.png";
import { Link, useLocation } from "react-router-dom";
import { obterPedidoAtivo } from "../data/pedidoAtivo";
import { obterUsuarioLogado } from "../data/usuario";

const navLinks = [
  { to: "/", label: "Home" },
  { to: "/#menu", label: "Cardápio" },
  { to: "/loyalty", label: "Fidelidade" },
];

const navLinkClass =
  "relative inline-block px-2 py-1 font-medium transition-all duration-300 hover:text-orange-100 after:absolute after:-bottom-0.5 after:left-0 after:h-px after:w-0 after:bg-white after:transition-all after:duration-300 hover:after:w-full";

const mobileNavLinkClass =
  "rounded-md px-3 py-2 transition-all duration-300 hover:translate-x-1 hover:bg-white/10 hover:text-orange-100";

const iconButtonClass =
  "rounded-full p-1 transition-all duration-300 hover:scale-110 hover:bg-white/20";

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname } = useLocation();
  const temPedidoAtivo = !!obterPedidoAtivo() && pathname !== "/status";
  const usuario = obterUsuarioLogado();
  const contaLink = usuario
    ? { to: "/account", label: "Conta" }
    : { to: "/login", label: "Entrar" };

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="relative bg-linear-to-l from-orange-500 to-orange-800 text-white">
      <div className="grid grid-cols-[auto_1fr_auto] items-center px-4 md:grid-cols-3">
        <Link to="/" aria-label="Raízes do Nordeste - Início">
          <img
            src={logo}
            alt="Raízes do Nordeste"
            className="h-20 w-20"
          />
        </Link>

        <nav className="hidden items-center justify-center gap-2 md:flex">
          {navLinks.map(({ to, label }) => (
            <Link key={to} to={to} className={navLinkClass}>
              {label}
            </Link>
          ))}
          <Link to={contaLink.to} className={navLinkClass}>
            {contaLink.label}
          </Link>
        </nav>

        <div className="flex items-center justify-end gap-2">
          {temPedidoAtivo && (
            <Link
              to="/status"
              state={{ acompanhar: true }}
              aria-label="Acompanhar pedido"
              className={iconButtonClass}
            >
              <Bell className="h-8 w-8" />
            </Link>
          )}
          <Link to="/cart" aria-label="Carrinho" className={iconButtonClass}>
            <ShoppingCart className="h-8 w-8" />
          </Link>
          <button
            type="button"
            className={`md:hidden ${iconButtonClass}`}
            aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? (
              <X className="h-8 w-8" />
            ) : (
              <Menu className="h-8 w-8" />
            )}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav className="flex flex-col gap-1 border-t border-orange-400/40 px-4 py-4 md:hidden">
          {navLinks.map(({ to, label }) => (
            <Link
              key={to}
              to={to}
              className={mobileNavLinkClass}
              onClick={closeMenu}
            >
              {label}
            </Link>
          ))}
          <Link
            to={contaLink.to}
            className={mobileNavLinkClass}
            onClick={closeMenu}
          >
            {contaLink.label}
          </Link>
        </nav>
      )}
    </header>
  );
};

export default Header;
