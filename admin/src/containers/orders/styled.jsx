import styled from "styled-components";

/* ================= PAGE ================= */

export const Page = styled.div`
  width: 85%;
  min-height: 100vh;
  float: right;

  background: #0b1220;
  color: white;
`;

/* ================= CONTAINER ================= */

export const Container = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 30px;
`;

/* ================= TITLE ================= */

export const Title = styled.h1`
  font-size: 34px;
  margin-bottom: 25px;
  font-weight: 800;
`;

/* ================= ORDERS GRID ================= */

export const OrdersGrid = styled.div`
  display: flex;
  flex-direction: column;
  gap: 18px;
`;

/* ================= ORDER CARD ================= */

export const OrderCard = styled.div`
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.08);

  padding: 20px;
  border-radius: 16px;

  transition: 0.3s;

  &:hover {
    transform: translateY(-4px);
    border-color: #3b82f6;
  }
`;

/* ================= ROW ================= */

export const Row = styled.div`
  display: flex;
  justify-content: space-between;
  margin-bottom: 10px;
`;

/* ================= LABEL / VALUE ================= */

export const Label = styled.span`
  color: #94a3b8;
  font-weight: 500;
`;

export const Value = styled.span`
  font-weight: 700;
  color: white;
`;

/* ================= STATUS ================= */

export const Status = styled.div`
  display: inline-block;
  margin-top: 10px;

  padding: 6px 14px;
  border-radius: 999px;

  font-size: 12px;
  font-weight: 700;

  background: ${({ status }) =>
    status === "Pending"
      ? "rgba(245, 158, 11, 0.2)"
      : status === "Delivered"
      ? "rgba(34, 197, 94, 0.2)"
      : "rgba(59, 130, 246, 0.2)"};

  color: ${({ status }) =>
    status === "Pending"
      ? "#fbbf24"
      : status === "Delivered"
      ? "#22c55e"
      : "#3b82f6"};
`;

/* ================= PRODUCTS ================= */

export const ProductsBox = styled.div`
  margin-top: 15px;
  display: flex;
  flex-direction: column;
  gap: 10px;
`;

/* PRODUCT ITEM */

export const ProductItem = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;

  background: rgba(255, 255, 255, 0.03);
  padding: 10px;
  border-radius: 10px;
`;

export const ProductImage = styled.img`
  width: 55px;
  height: 55px;
  border-radius: 10px;
  object-fit: cover;
`;

export const ProductInfo = styled.div`
  font-size: 14px;

  h4 {
    margin: 0;
    font-size: 14px;
    font-weight: 600;
  }

  p {
    margin: 3px 0 0;
    font-size: 12px;
    color: #94a3b8;
  }
`;

/* ================= DELETE BUTTON ================= */

export const DeleteBtn = styled.button`
  margin-top: 15px;

  width: 100%;
  padding: 10px;

  border: none;
  border-radius: 10px;

  background: #ef4444;
  color: white;

  font-weight: 700;
  cursor: pointer;

  transition: 0.3s;

  &:hover {
    background: #dc2626;
    transform: scale(1.02);
  }
`;