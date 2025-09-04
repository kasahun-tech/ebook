import { Route, Routes, useLocation, useNavigate, } from "react-router-dom";
import Home from "./components/Home";
import ProductDetail from "./components/Data/ProductDetail";
import OrderSuccessPage from "./components/Ordersuccess";
import CheckoutPage from "./components/Checkout";
import FavoritesPage from "./components/Favorite";
import CartPage from "./components/Cart";
import Shop from "./components/Shop";
import NavBar from "./components/Navbar";
import AuthForm from "./components/authform/auth";
import ContactForm from "./components/contact/contactForm";


function App() {
  const location =useLocation()
  const navigate =useNavigate()
  const isAuthRoute = location.pathname === "/login" || location.pathname === "/signup";
  return (
    <main className="relative min-h-screen w-screen overflow-x-hidden">
      <NavBar
       onAuthClick={(mode) => {
          navigate(mode === "login" ? "/login" : "/signup");
        }}
       />
      <Routes>
        <Route path="/" element={<Home/>} />
        <Route path="/shop" element={<Shop/>} />
        <Route path="/cart" element={<CartPage/>} />
        <Route path="/favorites" element={<FavoritesPage/>} />
        <Route path="/checkout" element={<CheckoutPage/>} />
        <Route path="/order-success" element={<OrderSuccessPage />} />
        <Route path="/product/:id" element={<ProductDetail/>} />
        <Route path="/contact" element={<ContactForm/>}/>
       
      </Routes>
      {isAuthRoute && (
        <AuthForm
          isLogin={location.pathname === "/login"}
          onClose={() => navigate("/shop")}
        />
      )}

    </main>
  );
}

export default App;
