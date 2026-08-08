import { Menu, ShoppingCart } from "lucide-react";
import logo from "/mainLogo.png";
const Header = () => {
  return (
    <header className="bg-linear-to-l from-orange-500 to-orange-800 text-white  flex items-center justify-between">
      <img src={logo} alt="" className="w-20 h-20" />
      <nav className="flex items-center gap-2 ">
        <ShoppingCart className="w-8 h-8" />
        <Menu className="w-8 h-8" />
      </nav>
    </header>
  );
};

export default Header;
