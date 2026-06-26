import { useState } from "react";

import {
  CheckoutContainer,
  CheckoutBox,
  Title,
  Form,
  InputGroup,
  Label,
  Input,
  CheckoutBtn,
} from "./styled";

export const Checkout = () => {

  const [formData, setFormData] = useState({
    firstName: "",
    secondName: "",
    phone: "",
  });

  // ================= HANDLE CHANGE =================

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // ================= SUBMIT ORDER =================

  const handleCheckout = async (e) => {
    e.preventDefault();

    try {

      const token = localStorage.getItem("token");

      const res = await fetch(
        "http://localhost:3001/checkout/createorder",
        {
          method: "POST",

          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`, // ✅ TOKEN ADDED
          },

          body: JSON.stringify(formData),
        }
      );

      const data = await res.json();

      console.log(data);

      alert("✅ Order Successfully Placed");

    } catch (error) {
      console.log(error);
    }
  };

  return (
    <CheckoutContainer>

      <CheckoutBox>

        <Title>Proceed To Checkout</Title>

        <Form onSubmit={handleCheckout}>

          {/* FIRST NAME */}
          <InputGroup>
            <Label>Name</Label>
            <Input
              type="text"
              name="firstName"
              placeholder="Enter your name"
              value={formData.firstName}
              onChange={handleChange}
              required
            />
          </InputGroup>

          {/* SECOND NAME */}
          <InputGroup>
            <Label>Second Name</Label>
            <Input
              type="text"
              name="secondName"
              placeholder="Enter your second name"
              value={formData.secondName}
              onChange={handleChange}
              required
            />
          </InputGroup>

          {/* PHONE */}
          <InputGroup>
            <Label>Phone Number</Label>
            <Input
              type="text"
              name="phone"
              placeholder="Enter your phone number"
              value={formData.phone}
              onChange={handleChange}
              required
            />
          </InputGroup>

          <CheckoutBtn type="submit">
            Place Order
          </CheckoutBtn>

        </Form>

      </CheckoutBox>

    </CheckoutContainer>
  );
};