import "./App.css";
import Login from "./pages/Login";
import Dashboard from "./components/Dashboard";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Calls from "./pages/Calls";
import Layout from "./components/Layout";
import Enginner from "./pages/Enginner";

import Products from "./pages/Products";
import Reviews from "./pages/Reviews";
import Customers from "./pages/Customers";


function App() {
  return (
    <Router>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route element={<Layout />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/calls" element={<Calls />} />
          <Route path="/enginner" element={<Enginner />} />
          
          <Route path="/products" element={<Products />} />
          <Route path="/customers" element={<Customers />} />
          <Route path="/reviews" element={<Reviews />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
