import styled from "styled-components";

/* MAIN */

export const MainDiv = styled.div`
  min-height: 100vh;

  background: #0b1220;

  color: white;
`;

/* HERO */

export const Hero = styled.div`
  text-align: center;

  padding: 80px 20px;

  background: linear-gradient(135deg, #0f172a, #1e293b);

  p {
    color: #94a3b8;
    margin-top: 10px;
  }
`;

export const Title = styled.h1`
  font-size: 50px;

  color: #60a5fa;

  @media (max-width: 768px) {
    font-size: 32px;
  }
`;

/* CONTAINER */

export const Container = styled.div`
  display: flex;

  justify-content: space-between;

  gap: 40px;

  padding: 60px 100px;

  @media (max-width: 900px) {
    flex-direction: column;
    padding: 30px 20px;
  }
`;

/* FORM */

export const Form = styled.div`
  flex: 1;

  display: flex;

  flex-direction: column;

  gap: 20px;

  background: rgba(255,255,255,0.05);

  padding: 25px;

  border-radius: 18px;

  border: 1px solid rgba(255,255,255,0.08);

  backdrop-filter: blur(10px);
`;

export const Label = styled.div`
  margin-bottom: 5px;

  color: #cbd5e1;
`;

export const Input = styled.input`
  width: 100%;

  padding: 12px;

  border-radius: 10px;

  border: 1px solid rgba(255,255,255,0.1);

  background: rgba(255,255,255,0.03);

  color: white;

  outline: none;
`;

export const TextArea = styled.textarea`
  width: 100%;

  height: 120px;

  padding: 12px;

  border-radius: 10px;

  border: 1px solid rgba(255,255,255,0.1);

  background: rgba(255,255,255,0.03);

  color: white;

  outline: none;

  resize: none;
`;

export const Button = styled.button`
  padding: 12px;

  border: none;

  border-radius: 10px;

  background: #3b82f6;

  color: white;

  font-weight: bold;

  cursor: pointer;

  transition: 0.2s;

  &:hover {
    background: #2563eb;
    transform: scale(1.03);
  }
`;

/* INFO BOX */

export const InfoBox = styled.div`
  width: 300px;

  display: flex;

  flex-direction: column;

  gap: 20px;

  @media (max-width: 900px) {
    width: 100%;
  }
`;

export const InfoItem = styled.div`
  background: rgba(255,255,255,0.05);

  border: 1px solid rgba(255,255,255,0.08);

  padding: 20px;

  border-radius: 16px;

  transition: 0.3s;

  &:hover {
    transform: translateY(-6px);
    border-color: #3b82f6;
  }

  h3 {
    color: #60a5fa;
    margin-bottom: 5px;
  }

  p {
    color: #cbd5e1;
  }
`;