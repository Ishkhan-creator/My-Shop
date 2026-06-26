import { BrowserRouter, Routes, Route } from "react-router-dom"
import { Home } from "./containers/home"
import { About } from "./containers/about"
import { Header } from "./components/header"
import { Contact } from "./containers/contact"
import { Productss } from "./containers/products"
import { Login } from "./containers/login"
import { Register } from "./containers/register"
import { Product } from "./containers/product"
import { Cart } from "./containers/cart"
import { Checkout } from "./containers/checkout"
import { Footer } from "./components/footer"

export const App = () => {
  return <BrowserRouter>
    <Header />
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<About />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="/products" element={<Productss />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/product/:id" element={<Product />} />
      <Route path="/cart" element={<Cart />} />
      <Route path="/checkout" element={<Checkout/>} />
    </Routes>
    <Footer />

  </BrowserRouter>
}