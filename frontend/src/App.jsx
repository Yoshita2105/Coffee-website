import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Menu from "./pages/Menu";
// import Reviews from "./pages/Reviews";
// import Contact from "./pages/Contact";
 import Offers from "./pages/Offers";
import HomeMain from "./pages/HomeMain";
import Admin from "./pages/Admin";
import OrderSummary from "./pages/OrderSummary";
import OrderDetails from "./pages/OrderDetails";





const App = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
         <Route path="/menu" element={<Menu />} />
          <Route path="/homemain" element={<HomeMain />} />
           
        <Route path="/order-details/:id" element={<OrderDetails />} />

        <Route path="/signup" element={<Signup />} />
        <Route path="/order"  element={<OrderSummary/>}/>
        <Route path="/admin" element={<Admin/>}/>
      </Routes>
    </Router>
  );
};

export default App;
