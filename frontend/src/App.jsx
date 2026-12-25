import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar'; // Navbar import karein
import Home from './pages/Home';
import Register from './pages/Register';
import Login from './pages/Login';
import AddProduct from './pages/AddProduct';
import ProductDetails from './pages/ProductDetails';
import Cart from './pages/Cart';
import OrderSuccess from './pages/OrderSuccess';


function App() {
  return (
    <Router>
      <div className="min-h-screen bg-slate-950 text-white">
        <Navbar /> {/* Navbar yahan aayega, Routes ke upar */}
        <Routes>
  {/* Line 13 ko replace kijiye: Ab main page par hi Home component dikhega */}
  <Route path="/" element={<Home />} /> 
  
  <Route path="/register" element={<Register />} />
  <Route path="/login" element={<Login />} />
  <Route path="/add-product" element={<AddProduct />} />
  <Route path="/product/:id" element={<ProductDetails />} />
  <Route path="/cart" element={<Cart />} />
  <Route path="/order-success" element={<OrderSuccess />} />
  
  {/* Ab /home waali extra line ki zaroorat nahi hai, use hata sakte hain */}
</Routes>
      </div>
    </Router>
  );
}

export default App;