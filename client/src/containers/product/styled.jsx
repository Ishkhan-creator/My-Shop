import styled from "styled-components";

/* ================= MAIN ================= */

export const MainDiv = styled.div`
  width: 100%;
  min-height: 100vh;
  background: radial-gradient(
      circle at top left,
      #111827,
      #0b1220,
      #070b14
    );
  color: white;
  overflow-x: hidden;
`;

/* ================= LAYOUT ================= */

export const Welcome = styled.div`
  width: 100%;
  min-height: 100vh;
  display: grid;
  grid-template-columns: 1fr 1fr;
  align-items: center;
  padding: 90px;
  gap: 80px;

  @media (max-width: 1000px) {
    grid-template-columns: 1fr;
    padding: 40px 20px;
    text-align: center;
  }
`;

/* ================= LEFT SIDE ================= */

export const Info = styled.div`
  max-width: 650px;
`;

export const Brand = styled.h1`
  font-size: 110px;
  font-weight: 900;
  letter-spacing: -3px;
  margin-bottom: 10px;
  color: #38bdf8;
  text-shadow: 0 0 40px rgba(56, 189, 248, 0.35);

  @media (max-width: 768px) {
    font-size: 70px;
  }
`;

export const Model = styled.h2`
  font-size: 46px;
  font-weight: 700;
  margin-bottom: 25px;
  color: #e2e8f0;

  @media (max-width: 768px) {
    font-size: 32px;
  }
`;

export const Desc = styled.p`
  font-size: 16px;
  line-height: 1.9;
  color: #94a3b8;
  margin-bottom: 35px;
`;

/* ================= PRICE ================= */

export const Price = styled.div`
  font-size: 42px;
  font-weight: 900;
  color: #38bdf8;
  margin-bottom: 35px;
`;

/* ================= SIZES ================= */

export const SizesTitle = styled.h3`
  margin-bottom: 15px;
  color: #e2e8f0;
`;

export const Sizes = styled.div`
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
  margin-bottom: 35px;

  @media (max-width: 1000px) {
    justify-content: center;
  }
`;

export const Size = styled.div`
  width: 52px;
  height: 52px;
  border-radius: 12px;
  border: 1px solid #334155;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  background: rgba(255, 255, 255, 0.03);
  transition: 0.3s;
  font-weight: 600;

  &:hover {
    background: #38bdf8;
    color: black;
    transform: translateY(-3px);
  }
`;

/* ================= COLORS ================= */

export const ColorsTitle = styled.h3`
  margin-bottom: 15px;
`;

export const Colors = styled.div`
  display: flex;
  gap: 12px;
  margin-bottom: 35px;

  @media (max-width: 1000px) {
    justify-content: center;
  }
`;

export const Color = styled.div`
  width: 38px;
  height: 38px;
  border-radius: 50%;
  cursor: pointer;
  border: 2px solid rgba(255, 255, 255, 0.2);
  transition: 0.3s;

  &:hover {
    transform: scale(1.2);
    border-color: #38bdf8;
  }
`;

/* ================= BUTTON ================= */

export const Btn = styled.button`
  padding: 16px 40px;
  border: none;
  border-radius: 14px;
  background: linear-gradient(135deg, #38bdf8, #0ea5e9);
  color: black;
  font-weight: 800;
  cursor: pointer;
  transition: 0.3s;
  box-shadow: 0 20px 40px rgba(56, 189, 248, 0.25);

  &:hover {
    transform: translateY(-4px);
    box-shadow: 0 30px 60px rgba(56, 189, 248, 0.35);
  }
`;

/* ================= REVIEWS ================= */

export const Reviews = styled.div`
  margin-top: 45px;
`;

export const ReviewTitle = styled.h3`
  margin-bottom: 20px;
  color: #e2e8f0;
`;

export const Review = styled.div`
  background: rgba(255, 255, 255, 0.03);
  border: 1px solid rgba(255, 255, 255, 0.08);
  padding: 16px;
  border-radius: 14px;
  margin-bottom: 12px;
  color: #94a3b8;
  line-height: 1.7;
  transition: 0.3s;

  &:hover {
    transform: translateX(5px);
    border-color: #38bdf8;
  }
`;

/* ================= RIGHT SIDE ================= */

export const ShoeBox = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
`;

export const Img = styled.img`
  width: 850px;
  max-width: 100%;
  object-fit: contain;
  transition: 0.5s;
  filter: drop-shadow(0 40px 80px rgba(56, 189, 248, 0.25));

  &:hover {
    transform: rotate(-6deg) scale(1.05);
  }

  @media (max-width: 1200px) {
    width: 600px;
  }

  @media (max-width: 768px) {
    width: 320px;
  }
`;