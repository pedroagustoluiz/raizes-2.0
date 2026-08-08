import { Link } from "react-router-dom";
import logo from "/mainLogo.png";
import { Clock, MapPin, Phone } from "lucide-react";

const navLinks = [
  { to: "/", label: "Home" },
  { to: "/cardapio", label: "Cardápio" },
  { to: "/pedidos", label: "Meus Pedidos" },
  { to: "/unidades", label: "Unidades" },
];

const footerLinkClass =
  "relative inline-block text-sm text-orange-100 transition-all duration-300 hover:translate-x-1 hover:text-white after:absolute after:-bottom-0.5 after:left-0 after:h-px after:w-0 after:bg-white after:transition-all after:duration-300 hover:after:w-full";

const footerContactLinkClass =
  "text-sm text-orange-100 transition-all duration-300 hover:translate-x-1 hover:text-white";

const footerIconClass =
  "h-5 w-5 shrink-0 text-orange-100 transition-all duration-300 group-hover:scale-110 group-hover:text-white";

const Footer = () => {
  return (
    <footer className="mt-auto w-full bg-linear-to-l from-orange-500 to-orange-800 text-white">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-10 text-center md:grid-cols-3 md:text-left">
        <div className="flex flex-col items-center gap-3 md:items-start">
          <img
            src={logo}
            alt="Raízes do Nordeste"
            className="h-28 w-28 object-contain"
          />
          <p className="max-w-xs text-sm text-orange-100">
            O sabor que nasce da tradição.
          </p>
          <div className="flex items-center gap-3 pt-1">
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="rounded-full p-2 transition-all duration-300 hover:scale-110 hover:bg-white/20 hover:shadow-md"
            >
              <InstagramIcon className="h-5 w-5" />
            </a>
            <a
              href="https://wa.me/5511999999999"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
              className="rounded-full p-2 transition-all duration-300 hover:scale-110 hover:bg-white/20 hover:shadow-md"
            >
              <WhatsAppIcon className="h-5 w-5" />
            </a>
          </div>
        </div>

        <div>
          <h2 className="mb-4 text-lg font-bold">Navegação</h2>
          <ul className="flex flex-col gap-2">
            {navLinks.map(({ to, label }) => (
              <li key={to}>
                <Link to={to} className={footerLinkClass}>
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="mb-4 text-lg font-bold">Contato e Local</h2>
          <ul className="flex flex-col items-center gap-3 md:items-start">
            <li className="flex items-center gap-2 text-sm text-orange-100">
              <Clock className="h-5 w-5 shrink-0" />
              <span>Segunda a Domingo, das 09:00 às 18h</span>
            </li>
            <li className="group flex items-center gap-2 text-sm">
              <MapPin className={footerIconClass} />
              <a
                href="https://maps.google.com/?q=Rua+das+Flores,+123+São+Paulo"
                target="_blank"
                rel="noopener noreferrer"
                className={footerContactLinkClass}
              >
                Rua das Flores, 123 - Centro - São Paulo - SP
              </a>
            </li>
            <li className="group flex items-center gap-2 text-sm">
              <Phone className={footerIconClass} />
              <a href="tel:+5511999999999" className={footerContactLinkClass}>
                (11) 99999-9999
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/20 py-4 text-center text-sm text-orange-100">
        © {new Date().getFullYear()} Raízes do Nordeste · Todos os direitos reservados
      </div>
    </footer>
  );
};

export default Footer;

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.435 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}
