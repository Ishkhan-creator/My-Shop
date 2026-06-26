import styled from "styled-components";

/* WRAPPER */

export const AboutWrapper = styled.div`
  width: 100%;
  min-height: 100vh;
  background: radial-gradient(circle at top, #0f172a, #050814);
  color: white;
`;

/* HERO */

export const Hero = styled.div`
  text-align: center;
  padding: 100px 20px;
`;

export const Title = styled.h1`
  font-size: 60px;
  font-weight: 900;

  background: linear-gradient(90deg, #3b82f6, #60a5fa, #a78bfa);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;

  margin-bottom: 15px;

  @media (max-width: 768px) {
    font-size: 38px;
  }
`;

export const Subtitle = styled.p`
  max-width: 700px;
  margin: auto;
  color: #cbd5e1;
  font-size: 18px;
  line-height: 1.7;
`;

/* SECTION */

export const Section = styled.div`
  padding: 60px 100px;
  text-align: center;

  @media (max-width: 900px) {
    padding: 40px 20px;
  }

  h2 {
    font-size: 30px;
    margin-bottom: 15px;
  }

  p {
    max-width: 750px;
    margin: auto;
    color: #94a3b8;
    line-height: 1.7;
  }
`;

/* GRID */

export const Grid = styled.div`
  margin-top: 40px;

  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));

  gap: 20px;
`;

/* CARD */

export const Card = styled.div`
  background: rgba(255,255,255,0.05);

  border: 1px solid rgba(255,255,255,0.08);

  border-radius: 20px;

  padding: 25px;

  transition: 0.3s;

  backdrop-filter: blur(10px);

  &:hover {
    transform: translateY(-10px) scale(1.02);
    border-color: #3b82f6;
    box-shadow: 0 20px 40px rgba(59,130,246,0.2);
  }

  p {
    color: #cbd5e1;
    font-size: 14px;
  }
`;

/* CARD TITLE */

export const CardTitle = styled.h3`
  margin-bottom: 10px;
  color: #60a5fa;
`;