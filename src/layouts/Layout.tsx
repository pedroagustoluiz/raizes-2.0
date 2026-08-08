import { Outlet } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";

const Layout = () => {
  return (
    <div className="flex min-h-screen flex-col text-white">
      <Header />
      <main className="flex-1 text-black">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
};

export default Layout;
