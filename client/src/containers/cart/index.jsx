import { useEffect, useState } from "react";
import axios from "axios";

import {
  Container,
  Title,
  CartWrapper,
  CartBox,
  Summary,
  Product,
  Info,
  Image,
  ProductDetails,
  Price,
  RemoveButton,
  Total,
  Empty,
  Divider,
  QuantityBox,
  QuantityButton,
  QuantityNumber,
  Checkout,
} from "./styled";

export const Cart = () => {

  const [cart, setCart] = useState([]);

  // =====================================================
  // FETCH CART
  // =====================================================

  const fetchCart = async () => {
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

      setCart(res.data.cart);

    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchCart();
  }, []);

  // =====================================================
  // REMOVE PRODUCT
  // =====================================================

  const removeProduct = async (id) => {
    try {

      const token = localStorage.getItem("token");

      await axios.delete(
        `http://localhost:3001/cart/removecart/${id}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setCart((prev) =>
        prev.filter((item) => item._id !== id)
      );

    } catch (error) {
      console.log(error);
    }
  };

  // =====================================================
  // UPDATE QUANTITY
  // =====================================================

  const updateQuantity = async (id, quantity) => {
    if (quantity < 1) return;

    try {

      const token = localStorage.getItem("token");

      await axios.put(
        `http://localhost:3001/cart/updatecart/${id}`,
        { quantity },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setCart((prev) =>
        prev.map((item) =>
          item._id === id
            ? { ...item, quantity }
            : item
        )
      );

    } catch (error) {
      console.log(error);
    }
  };

  // =====================================================
  // TOTAL PRICE
  // =====================================================

  const total = cart.reduce((acc, item) => {
    return acc + item.product.price * item.quantity;
  }, 0);

  return (
    <Container>

      <Title>Shopping Cart</Title>

      {cart.length === 0 ? (

        <CartBox>
          <Empty>Your cart is empty 🛒</Empty>
        </CartBox>

      ) : (

        <CartWrapper>

          {/* LEFT SIDE */}
          <CartBox>

            {cart.map((item) => (

              <Product key={item._id}>

                <Info>

                  <Image src={item.product?.image} />

                  <ProductDetails>

                    <h2>{item.product?.name}</h2>

                    <p>{item.product?.price} AMD</p>

                    {/* QUANTITY */}
                    <QuantityBox>

                      <QuantityButton
                        onClick={() =>
                          updateQuantity(
                            item._id,
                            item.quantity - 1
                          )
                        }
                      >
                        -
                      </QuantityButton>

                      <QuantityNumber>
                        {item.quantity}
                      </QuantityNumber>

                      <QuantityButton
                        onClick={() =>
                          updateQuantity(
                            item._id,
                            item.quantity + 1
                          )
                        }
                      >
                        +
                      </QuantityButton>

                    </QuantityBox>

                    <RemoveButton
                      onClick={() =>
                        removeProduct(item._id)
                      }
                    >
                      Remove
                    </RemoveButton>

                  </ProductDetails>

                </Info>

                <Price>
                  {item.product.price * item.quantity} AMD
                </Price>

              </Product>

            ))}

          </CartBox>

          {/* RIGHT SIDE */}
          <Summary>

            <h2>Order Summary</h2>

            <div>
              <span>Items</span>
              <span>{cart.length}</span>
            </div>

            <div>
              <span>Shipping</span>
              <span>Free</span>
            </div>

            <Divider />

            <Total>
              <span>Total</span>
              <span>{total} AMD</span>
            </Total>

            {/* ✅ NORMAL PRO BUTTON */}
            <Checkout to="/checkout">
              Proceed To Checkout
            </Checkout>

          </Summary>

        </CartWrapper>
      )}

    </Container>
  );
};