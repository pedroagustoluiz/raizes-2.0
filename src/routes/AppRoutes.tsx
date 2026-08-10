import { Routes, Route } from "react-router-dom";

import Home from "../pages/Home";
import Layout from "../layouts/Layout";
import Cart from "../pages/Cart";
import Loyalty from "../pages/Loyalty";
import Login from "../pages/Login";
import Register from "../pages/Register";
import Account from "../pages/Account";
import Status from "../pages/Status";

const AppRoutes = () => {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/loyalty" element={<Loyalty />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/account" element={<Account />} />
        <Route path="/status" element={<Status />} />
      </Route>
    </Routes>
  );
};

export default AppRoutes;
