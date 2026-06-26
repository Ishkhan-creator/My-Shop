import { useEffect, useState } from "react";
import axios from "axios";

import {
  Page,
  Container,
  Title,
  OrdersGrid,
  OrderCard,
  Row,
  Label,
  Value,
  ProductsBox,
  ProductItem,
  ProductImage,
  ProductInfo,
  Status,
  DeleteBtn,
} from "./styled";

export const AdminOrders = () => {

  const [orders, setOrders] = useState([]);

  // ================= GET ORDERS =================

  const getOrders = async () => {
    try {

      const token = localStorage.getItem("token");

      const res = await axios.get(
        "http://localhost:3001/checkout/allorders",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setOrders(res.data.orders);

    } catch (error) {
      console.log(error.response?.data || error.message);
    }
  };

  useEffect(() => {
    getOrders();
  }, []);

  // ================= DELETE ORDER =================

  const deleteOrder = async (id) => {
    try {

      const token = localStorage.getItem("token");

      await axios.delete(
        `http://localhost:3001/checkout/deleteorder/${id}`,
      );

      setOrders((prev) => prev.filter((o) => o._id !== id));

    } catch (error) {
      console.log(error.response?.data || error.message);
    }
  };

  return (
    <Page>

      <Container>

        <Title>Admin Orders</Title>

        <OrdersGrid>

          {orders.length === 0 ? (
            <p>No orders found</p>
          ) : (
            orders.map((order) => (

              <OrderCard key={order._id}>

                <Row>
                  <Label>Customer:</Label>
                  <Value>
                    {order.firstName} {order.secondName}
                  </Value>
                </Row>

                <Row>
                  <Label>Phone:</Label>
                  <Value>{order.phone}</Value>
                </Row>

                <Row>
                  <Label>Total:</Label>
                  <Value>{order.totalPrice} AMD</Value>
                </Row>

                <Status status={order.status}>
                  {order.status}
                </Status>

                <ProductsBox>

                  {order.products.map((p, index) => (

                    <ProductItem key={index}>

                      <ProductImage src={p.image} />

                      <ProductInfo>
                        <div>{p.name}</div>
                        <div>{p.price} AMD</div>
                        <div>Qty: {p.quantity}</div>
                      </ProductInfo>

                    </ProductItem>

                  ))}

                </ProductsBox>

                <DeleteBtn onClick={() => deleteOrder(order._id)}>
                  Delete
                </DeleteBtn>

              </OrderCard>

            ))
          )}

        </OrdersGrid>

      </Container>

    </Page>
  );
};