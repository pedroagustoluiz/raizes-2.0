import { Menu, ShoppingCart, X } from "lucide-react";
import { useState } from "react";
import logo from "/mainLogo.png";
import { Link } from "react-router-dom";

const navLinks = [
  { to: "/", label: "Home" },
  { to: "/#menu", label: "Cardápio" },
  { to: "/loyalty", label: "Fidelidade" },
  { to: "/account", label: "Conta" },
];

const navLinkClass =
  "relative inline-block px-2 py-1 font-medium transition-all duration-300 hover:text-orange-100 after:absolute after:-bottom-0.5 after:left-0 after:h-px after:w-0 after:bg-white after:transition-all after:duration-300 hover:after:w-full";

const mobileNavLinkClass =
  "rounded-md px-3 py-2 transition-all duration-300 hover:translate-x-1 hover:bg-white/10 hover:text-orange-100";

const iconButtonClass =
  "rounded-full p-1 transition-all duration-300 hover:scale-110 hover:bg-white/20";

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="relative bg-linear-to-l from-orange-500 to-orange-800 text-white">
      <div className="grid grid-cols-[auto_1fr_auto] items-center px-4 md:grid-cols-3">
        <img src={logo} alt="" className="w-20 h-20" />

        <nav className="hidden items-center justify-center gap-2 md:flex">
          {navLinks.map(({ to, label }) => (
            <Link key={to} to={to} className={navLinkClass}>
              {label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center justify-end gap-2">
          <button
            type="button"
            aria-label="Carrinho"
            className={iconButtonClass}
          >
            <Link to="/cart">
              <ShoppingCart className="w-8 h-8" />
            </Link>
          </button>
          <button
            type="button"
            className={`md:hidden ${iconButtonClass}`}
            aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? (
              <X className="w-8 h-8" />
            ) : (
              <Menu className="w-8 h-8" />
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
        </nav>
      )}
    </header>
  );
};

export default Header;
