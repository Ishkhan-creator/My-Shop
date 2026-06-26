import styled from "styled-components";

/* ================= MAIN LAYOUT ================= */

export const Page = styled.div`
  margin-left: 240px;
  padding: 24px;
  min-height: 100vh;
  background: #0b1220;
  color: white;
  font-family: system-ui;
`;

/* ================= TOP BAR ================= */

export const TopBar = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;

  padding: 14px 20px;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 14px;

  margin-bottom: 20px;

  .title {
    font-size: 18px;
    font-weight: 700;
  }

  input {
    padding: 10px 14px;
    border-radius: 10px;
    border: none;
    outline: none;
    width: 220px;
    background: rgba(255, 255, 255, 0.08);
    color: white;
  }
`;

/* ================= STATS ================= */

export const TopStatsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 16px;
  margin-bottom: 20px;

  @media (max-width: 1000px) {
    grid-template-columns: repeat(2, 1fr);
  }

  @media (max-width: 600px) {
    grid-template-columns: 1fr;
  }
`;

export const StatBox = styled.div`
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 16px;

  padding: 18px;

  display: flex;
  justify-content: space-between;
  align-items: center;

  transition: 0.3s;

  &:hover {
    transform: translateY(-5px);
    border-color: #3b82f6;
  }

  h2 {
    margin: 0;
    font-size: 22px;
  }

  p {
    margin: 0;
    font-size: 13px;
    opacity: 0.7;
  }

  .icon {
    width: 42px;
    height: 42px;
    border-radius: 12px;
    background: #3b82f6;
    display: flex;
    align-items: center;
    justify-content: center;
  }
`;

/* ================= STATUS CARDS ================= */

export const StatusRibbonGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 16px;
  margin-bottom: 20px;

  @media (max-width: 900px) {
    grid-template-columns: repeat(2, 1fr);
  }
`;

export const RibbonCard = styled.div`
  padding: 14px;
  border-radius: 14px;

  background: rgba(255, 255, 255, 0.05);
  border-left: 4px solid
    ${({ $type }) =>
      $type === "processing"
        ? "#f59e0b"
        : $type === "shipped"
        ? "#3b82f6"
        : $type === "delivered"
        ? "#22c55e"
        : "#ef4444"};

  display: flex;
  justify-content: space-between;
  align-items: center;

  font-weight: 600;
`;

/* ================= GRID SECTION ================= */

export const SplitSection = styled.div`
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: 20px;

  @media (max-width: 900px) {
    grid-template-columns: 1fr;
  }
`;

export const ContentBlock = styled.div`
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 16px;

  padding: 20px;

  h3 {
    margin-bottom: 15px;
  }
`;

/* ================= PRODUCT LIST ================= */

export const MediaListItem = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;

  padding: 12px 0;
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);

  .left {
    display: flex;
    align-items: center;
    gap: 12px;
  }

  img {
    width: 45px;
    height: 45px;
    border-radius: 10px;
    object-fit: cover;
  }

  .name {
    font-weight: 600;
  }

  .price {
    color: #3b82f6;
    font-weight: 700;
  }
`;

/* ================= ORDERS ================= */

export const OrderListItem = styled.div`
  display: flex;
  justify-content: space-between;

  padding: 12px 0;
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);

  .user {
    font-weight: 600;
  }

  .status {
    padding: 4px 10px;
    border-radius: 20px;
    font-size: 12px;
    background: #3b82f6;
  }
`;

export const Badge = styled.span`
  padding: 4px 10px;
  border-radius: 20px;
  font-size: 12px;

  background: ${({ $status }) =>
    $status === "delivered"
      ? "#22c55e"
      : $status === "processing"
      ? "#f59e0b"
      : "#3b82f6"};

  color: white;
`;

/* ================= SMALL INFO GRID ================= */

export const InfoGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 10px;
`;

export const InfoCard = styled.div`
  background: rgba(255, 255, 255, 0.04);
  padding: 14px;
  border-radius: 12px;

  h4 {
    margin: 0;
  }

  p {
    margin: 5px 0 0;
    font-size: 12px;
    opacity: 0.7;
  }
`;