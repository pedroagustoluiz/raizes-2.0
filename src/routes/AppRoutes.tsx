import { Routes, Route } from "react-router-dom";

import Home from "../pages/Home";
import Layout from "../layouts/Layout";
import Cart from "../pages/Cart";
import Loyalty from "../pages/Loyalty";
import Login from "../pages/Login";

const AppRoutes = () => {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/loyalty" element={<Loyalty />} />
        <Route path="/login" element={<Login />} />
      </Route>
    </Routes>
  );
};

export default AppRoutes;
