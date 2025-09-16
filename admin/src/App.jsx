import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import NavbarSidebar from "./components/Sidebar";

// Pages
import Dashboard from "./pages/Dashboard";
import ListProducts from "./pages/ListProducts";
import UpdateProducts from "./pages/UpdateProducts";
import OrderHistory from "./pages/OrderHistory";
import Category from "./pages/Category";
import Logout from "./pages/Logout";
import CardProductForm from "./pages/CardProduct/CardProductForm";
import CardProductIdForm from "./pages/CardProduct/CardProductIdForm";
import Success from "./pages/CardProduct/Success";

function App() {
  return (
    <Router>
      <NavbarSidebar>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/list-products" element={<ListProducts />} />
         
          <Route path="/update-products" element={<UpdateProducts />} />
          <Route path="/order-history" element={<OrderHistory />} />
          <Route path="/category" element={<Category />} />
          <Route path="/logout" element={<Logout />} />
            <Route path="/product-form" element={<CardProductForm />} />
        <Route path="/product-form/:id" element={<CardProductIdForm />} />
        <Route path="/success" element={<Success />} />
        </Routes>
      </NavbarSidebar>
    </Router>
  );
}

export default App;
