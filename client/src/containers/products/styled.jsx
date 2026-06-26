import { Link } from "react-router-dom";
import styled from "styled-components";

/* MAIN */

export const Container = styled.div`
  min-height: 100px;

  display: flex;

  gap: 25px;

  padding: 30px 80px;

  background: #0b1220;

  @media (max-width: 900px) {
    flex-direction: column;
    padding: 20px;
  }
`;

/* SIDEBAR */

export const Sidebar = styled.div`
  width: 240px;

  background: rgba(255,255,255,0.05);

  border: 1px solid rgba(255,255,255,0.08);

  border-radius: 16px;

  padding: 20px;

  height: fit-content;

  color: white;
`;

export const CategoryTitle = styled.h2`
  color: #60a5fa;

  margin-bottom: 15px;
`;

export const CategoryItem = styled.div`
  padding: 10px;

  margin-bottom: 8px;

  border-radius: 10px;

  background: rgba(255,255,255,0.04);

  cursor: pointer;

  color: #cbd5e1;

  transition: 0.2s;

  &:hover {
    background: #3b82f6;
    color: white;
    transform: translateX(5px);
  }
`;

/* GRID */

export const ProductsGrid = styled.div`
  flex: 1;

  display: grid;

  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));

  gap: 20px;
`;

/* CARD */

export const Card = styled(Link)`
  background: rgba(255,255,255,0.05);

  border: 1px solid rgba(255,255,255,0.08);

  border-radius: 18px;

  padding: 18px;

  text-align: center;

  color: white;

  transition: 0.3s;

  &:hover {
    transform: translateY(-8px);
    border-color: #3b82f6;
  }
`;

/* IMAGE */

export const Img = styled.img`
  width: 140px;
  height: 140px;

  object-fit: contain;

  margin-bottom: 10px;

  transition: 0.3s;

  ${Card}:hover & {
    transform: scale(1.08);
  }
`;

/* NAME */

export const Name = styled.div`
  font-size: 15px;

  margin-bottom: 6px;

  color: #e2e8f0;
`;

/* PRICE */

export const Price = styled.div`
  font-size: 18px;

  font-weight: 800;

  color: #60a5fa;

  margin-bottom: 12px;
`;

/* BUTTON */

export const Btn = styled.button`
  width: 100%;

  padding: 10px;

  border: none;

  border-radius: 10px;

  background: #3b82f6;

  color: white;

  font-weight: 700;

  cursor: pointer;

  transition: 0.2s;

  &:hover {
    background: #2563eb;
    transform: scale(1.03);
  }
`;