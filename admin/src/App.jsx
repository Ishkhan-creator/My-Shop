import { BrowserRouter, Routes, Route } from "react-router-dom"
import { Products, Users, Dashboard } from "./containers"
import { Headerr } from "./components/header"
import { AdminOrders } from "./containers/orders"
import { AdminContact } from "./containers/contact"

export const App = () => {
  return <BrowserRouter>
    <Headerr />
    <Routes>
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/product" element={<Products />} />
      <Route path="/users" element={<Users />} />
      <Route path="/orders" element={<AdminOrders />} />
      <Route path="/contact" element={<AdminContact />} />


    </Routes>
  </BrowserRouter>
}