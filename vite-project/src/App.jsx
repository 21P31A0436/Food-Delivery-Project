import React, { useState } from 'react';
import Navbar from './components/navbar/Navbar';
import { Route, Routes } from 'react-router-dom';
import Home from './pages/Home/Home';
import Cart from './pages/Cart/Cart';
import PlaceOrder from './pages/PlaceOrder/PlaceOrder';
import Footer from './components/Footer/Footer';
import LoginPopup from './components/LoginPopup/LoginPopup';
import MyOrders from './pages/MyOrders/MyOrders';
import { ToastContainer } from 'react-toastify';
import "react-toastify/dist/ReactToastify.css";
import StoreContextProvider from './context/StoreContext';
import TrackOrder from './pages/TrackOder/TrackOrder';

const App = () => {
  const [showLogin, setShowLogin] = useState(false);

  return (
    <>
      {/* Toast globally */}
      <ToastContainer position="top-center" autoClose={1500} />

      {/* Store Context Wrapper */}
      <StoreContextProvider setShowLogin={setShowLogin}>

        {/* Login Popup */}
        {showLogin && <LoginPopup setShowLogin={setShowLogin} />}

        <div className="app">

          {/* Navbar */}
          <Navbar setShowLogin={setShowLogin} />

          {/* Routes */}
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/signup" element={<LoginPopup />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/order" element={<PlaceOrder />} />
            <Route path="/myorders" element={<MyOrders />} />
            <Route path='/track/:orderId' element={<TrackOrder />} />
          </Routes>
        </div>

        {/* Footer */}
        <Footer />

      </StoreContextProvider>
    </>
  );
};

export default App;
