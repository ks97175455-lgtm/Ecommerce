import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Home from "./components/Home";
import Products1 from "./components/Products1";
import Login from "./components/Login";
import Cart from "./components/Cart";
import Signup from "./components/Signup";
import Admin from "./components/Admin";
import "./components/styles.css";

/* 🔒 Protect normal user pages */
const PrivateRoute = ({ children }) => {
  const isLoggedIn = localStorage.getItem("isLoggedIn") === "true";
  return isLoggedIn ? children : <Navigate to="/login" />;
};

/* 👑 Protect admin page */
const AdminRoute = ({ children }) => {
  const username = localStorage.getItem("username");
  return username === "admin" ? children : <Navigate to="/products" />;
};

function App() {
  return (
    <HashRouter>
      <Routes>

        {/* Public Pages */}
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

        {/* User Protected Pages */}
        <Route
          path="/products"
          element={
            <PrivateRoute>
              <Products1 />
            </PrivateRoute>
          }
        />

        <Route
          path="/cart"
          element={
            <PrivateRoute>
              <Cart />
            </PrivateRoute>
          }
        />

        {/* Admin Only Page */}
        <Route
          path="/admin"
          element={
            <AdminRoute>
              <Admin />
            </AdminRoute>
          }
        />

      </Routes>
    </HashRouter>
  );
}

export default App;
