import React from "react";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Footer from "./components/Footer";
import ProductCatgeoryVariant1 from "./pages/ProductCatgeoryVariant1";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { Routes, Route, Navigate } from "react-router-dom";
import Description from "../../my-app/src/pages/Description";
import SquareVisitingCardTemplates from "../../my-app/src/pages/SquareVisitingCardTemplates";
import MyAccount from "./pages/MyAccount";

import "react-inner-image-zoom/lib/styles.min.css";
import CanvaButton from "./components/CanvaButton";
import OAuthHandler from "./components/OAuthHandler";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import OrderDetails from "./pages/OrderDetails";
import ProductCatgeoryVariant2 from "./pages/ProductCatgeoryVariant2";
import HelpCenter from "./pages/HelpCenter";

const App = () => {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/products-category" element={<ProductCatgeoryVariant1 />} />
        <Route path="/products-category-2" element={<ProductCatgeoryVariant2 />} />
        <Route path="*" element={<Navigate to="/" />} />
        <Route path="/products/:category/:item" element={<Description />} />
        <Route path="/account/:tabId?" element={<MyAccount />} />
        <Route path="/account" element={<MyAccount />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/order-details" element={<OrderDetails />} />
        <Route path="/help" element={<HelpCenter />} />
        <Route
          path="/visiting-cards/square/templates"
          element={<SquareVisitingCardTemplates />}
        />
        {/* <Route path="/" element={<CanvaButton />} />
        <Route path="/oauth/callback" element={<OAuthHandler />} /> */}
      </Routes>
      <Footer />
    </>
  );
};

export default App;
