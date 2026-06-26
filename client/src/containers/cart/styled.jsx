import styled from "styled-components";
import { Link } from "react-router-dom";

/* ================= PAGE ================= */

export const Container = styled.div`
  width: 100%;
  min-height: 100vh;
  padding: 50px 100px;

  background: linear-gradient(135deg, #0f172a, #111827);

  color: white;

  @media (max-width: 900px) {
    padding: 20px;
  }
`;

export const Title = styled.h1`
  font-size: 42px;
  font-weight: 800;

  margin-bottom: 30px;

  color: #60a5fa;
`;

/* ================= WRAPPER ================= */

export const CartWrapper = styled.div`
  display: flex;
  gap: 30px;
  align-items: flex-start;

  @media (max-width: 900px) {
    flex-direction: column;
  }
`;

/* ================= CART LEFT ================= */

export const CartBox = styled.div`
  flex: 2;

  display: flex;
  flex-direction: column;
  gap: 18px;
`;

/* ================= PRODUCT CARD ================= */

export const Product = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;

  padding: 20px;

  background: rgba(255,255,255,0.05);

  border: 1px solid rgba(255,255,255,0.08);

  border-radius: 16px;

  backdrop-filter: blur(10px);

  transition: 0.3s;

  &:hover {
    transform: translateY(-5px);
    border-color: #3b82f6;
  }
`;

export const Info = styled.div`
  display: flex;
  gap: 15px;
  align-items: center;
`;

export const Image = styled.img`
  width: 90px;
  height: 90px;

  object-fit: contain;

  border-radius: 12px;

  background: white;
  padding: 5px;
`;

export const ProductDetails = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;

  h2 {
    font-size: 16px;
    color: #e2e8f0;
  }

  p {
    color: #60a5fa;
    font-weight: bold;
  }
`;

export const Price = styled.h2`
  font-size: 20px;
  color: #38bdf8;
`;

/* ================= QUANTITY ================= */

export const QuantityBox = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
`;

export const QuantityButton = styled.button`
  width: 30px;
  height: 30px;

  border: none;
  border-radius: 6px;

  background: #3b82f6;
  color: white;

  font-size: 18px;

  cursor: pointer;

  transition: 0.2s;

  &:hover {
    background: #2563eb;
    transform: scale(1.05);
  }
`;

export const QuantityNumber = styled.span`
  font-weight: bold;
`;

/* ================= REMOVE ================= */

export const RemoveButton = styled.button`
  background: transparent;
  border: none;

  color: #ef4444;

  cursor: pointer;

  font-weight: bold;

  &:hover {
    text-decoration: underline;
  }
`;

/* ================= SUMMARY ================= */

export const Summary = styled.div`
  flex: 1;

  position: sticky;
  top: 20px;

  background: rgba(255,255,255,0.05);

  border: 1px solid rgba(255,255,255,0.08);

  padding: 25px;

  border-radius: 16px;

  backdrop-filter: blur(10px);

  height: fit-content;

  h2 {
    color: #60a5fa;
  }

  div {
    display: flex;
    justify-content: space-between;

    margin-top: 10px;

    color: #cbd5e1;
  }
`;

export const Divider = styled.hr`
  margin: 20px 0;
  border: 1px solid rgba(255,255,255,0.1);
`;

export const Total = styled.div`
  display: flex;
  justify-content: space-between;

  font-size: 22px;
  font-weight: bold;

  color: white;
`;

/* ================= EMPTY ================= */

export const Empty = styled.div`
  text-align: center;

  padding: 80px;

  font-size: 22px;

  color: #94a3b8;
`;

/* ================= CHECKOUT ================= */

export const Checkout = styled(Link)`
  display: block;

  margin-top: 20px;

  padding: 14px;

  text-align: center;

  border-radius: 12px;

  background: linear-gradient(135deg, #3b82f6, #2563eb);

  color: white;

  font-weight: bold;

  text-decoration: none;

  transition: 0.3s;

  &:hover {
    transform: translateY(-3px);
  }
`;