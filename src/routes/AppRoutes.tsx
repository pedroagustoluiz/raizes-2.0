import { Routes, Route } from "react-router-dom";

import Home from "../pages/Home";
import Layout from "../layouts/Layout";
import Cart from "../pages/Cart";

const AppRoutes = () => {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/cart" element={<Cart />} />
      </Route>
    </Routes>
  );
};

export default AppRoutes;
