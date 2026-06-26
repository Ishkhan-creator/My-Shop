import styled from "styled-components";
import { Link } from "react-router-dom";

/* MAIN */

export const MainDiv = styled.div`
  width: 100%;
  min-height: 100vh;
  background: #0b1220;
`;

/* HERO */

export const Welcome = styled.div`
  width: 100%;
  min-height: 600px;

  display: flex;
  align-items: center;
  justify-content: space-between;

  padding: 0 100px;

  background: radial-gradient(
    circle at top left,
    #1d4ed8,
    #0b1220 60%
  );

  @media (max-width: 900px) {
    flex-direction: column;
    padding: 40px 20px;
    text-align: center;
  }
`;

export const LeftSide = styled.div`
  color: white;
`;

export const Sh = styled.h1`
  font-size: 80px;
  font-weight: 900;
  margin: 10px 0;

  color: #ffffff;

  @media (max-width: 768px) {
    font-size: 50px;
  }
`;

export const Btn = styled(Link)`
  display: inline-block;

  margin-top: 25px;

  padding: 14px 32px;

  background: #3b82f6;
  color: white;

  border-radius: 50px;

  font-weight: 700;

  text-decoration: none;

  transition: 0.3s;

  &:hover {
    transform: translateY(-3px);
    background: #2563eb;
  }
`;

export const Img = styled.img`
  width: 420px;

  filter: drop-shadow(0 20px 40px rgba(0,0,0,0.4));

  animation: float 4s ease-in-out infinite;

  @keyframes float {
    0% { transform: translateY(0); }
    50% { transform: translateY(-15px); }
    100% { transform: translateY(0); }
  }

  @media (max-width: 768px) {
    width: 260px;
  }
`;

/* TITLE */

export const Fpr = styled.h2`
  text-align: center;

  margin: 60px 0 30px;

  color: white;

  font-size: 34px;
  font-weight: 800;
`;

/* PRODUCTS */

export const Products = styled.div`
  max-width: 1200px;

  margin: auto;

  padding: 0 20px 60px;

  display: grid;

  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));

  gap: 20px;
`;

/* CARD */

export const Pr1 = styled.div`
  background: rgba(255, 255, 255, 0.06);

  backdrop-filter: blur(10px);

  border: 1px solid rgba(255,255,255,0.08);

  border-radius: 18px;

  padding: 18px;

  text-align: center;

  transition: 0.3s;

  &:hover {
    transform: translateY(-8px);
    border-color: #3b82f6;
  }
`;

export const Nkarner = styled.img`
  width: 150px;
  height: 150px;

  object-fit: contain;

  transition: 0.3s;

  ${Pr1}:hover & {
    transform: scale(1.08);
  }
`;

export const Price = styled.div`
  margin: 10px 0;

  font-size: 20px;
  font-weight: 800;

  color: #3b82f6;
`;

export const AddBtn = styled.button`
  width: 100%;

  padding: 10px;

  border: none;
  border-radius: 10px;

  background: #3b82f6;

  color: white;

  font-weight: 700;

  cursor: pointer;

  transition: 0.3s;

  &:hover {
    background: #2563eb;
    transform: scale(1.03);
  }
`;

/* FOOTER */

export const Free = styled.div`
  background: #0f172a;

  padding: 40px 20px;

  display: grid;

  grid-template-columns: repeat(4, 1fr);

  gap: 20px;

  text-align: center;

  color: white;

  div {
    padding: 20px;

    background: rgba(255,255,255,0.05);

    border-radius: 12px;

    transition: 0.3s;
  }

  div:hover {
    background: #3b82f6;
    transform: translateY(-5px);
  }

  @media (max-width: 900px) {
    grid-template-columns: repeat(2, 1fr);
  }

  @media (max-width: 600px) {
    grid-template-columns: 1fr;
  }
`;