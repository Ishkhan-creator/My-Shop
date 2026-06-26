import { useEffect, useState } from "react";
import axios from "axios";

import {
  MainDiv,
  Welcome,
  LeftSide,
  Sh,
  Btn,
  Img,
  Fpr,
  Products,
  Pr1,
  Nkarner,
  Price,
  AddBtn,
  Free,
} from "./styled";

import BasketImage from "../../assets/images/basket.png";

export const Home = () => {
  const [products, setProducts] = useState([]);
  const [cartItems, setCartItems] = useState([]);

  const getProducts = async () => {
    try {
      const res = await axios.get(
        "http://localhost:3001/product/getproduct"
      );

      // ✅ ONLY FIRST 4 PRODUCTS
      setProducts(res.data.products.slice(0, 4));
    } catch (error) {
      console.log(error);
    }
  };

  const getCart = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await axios.get(
        "http://localhost:3001/cart/getcart",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setCartItems(res.data.cart);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getProducts();
    getCart();
  }, []);

  const addToCart = async (productId) => {
    try {
      const isExist = cartItems.find(
        (item) => item.product._id === productId
      );

      if (isExist) {
        alert("❌ Already in cart");
        return;
      }

      const token = localStorage.getItem("token");

      await axios.post(
        "http://localhost:3001/cart/addcart",
        { productId },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert("✅ Added to cart");
      getCart();
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <MainDiv>

      {/* HERO */}
      <Welcome>
        <LeftSide>
          <p>WELCOME TO</p>
          <Sh>MY SHOP</Sh>
          <p>Best products, best prices</p>

          <Btn to="/products">
            View All Products
          </Btn>
        </LeftSide>

        <Img src={BasketImage} />
      </Welcome>

      {/* FEATURED */}
      <Fpr>FEATURED PRODUCTS</Fpr>

      <Products>
        {products.map((item) => (
          <Pr1 key={item._id}>
            <Nkarner src={item.image} />
            <div>{item.name}</div>
            <Price>{item.price} AMD</Price>

            <AddBtn onClick={() => addToCart(item._id)}>
              Add to Cart
            </AddBtn>
          </Pr1>
        ))}
      </Products>

      {/* FOOTER */}
      <Free>
        <div>Free Delivery</div>
        <div>Secure Payment</div>
        <div>24/7 Support</div>
        <div>Easy Returns</div>
      </Free>

    </MainDiv>
  );
};