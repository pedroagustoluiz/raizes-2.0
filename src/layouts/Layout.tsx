import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";

const Layout = () => {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (!hash) return;

    const sectionId = hash.replace("#", "");
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  }, [pathname, hash]);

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
