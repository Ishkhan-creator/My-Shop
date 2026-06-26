import styled from "styled-components";
import { Link } from "react-router-dom";

/* PAGE BACKGROUND */
export const AuthBox1 = styled.div`
  width: 100%;
  min-height: 100vh;

  display: flex;
  justify-content: center;
  align-items: center;

  background: linear-gradient(
    135deg,
    #0f172a,
    #1e293b,
    #0b1220
  );
`;

/* LOGIN CARD */
export const AuthContainer1 = styled.div`
  width: 100%;
  max-width: 420px;

  background: rgba(255, 255, 255, 0.08);

  backdrop-filter: blur(15px);

  border: 1px solid rgba(255, 255, 255, 0.1);

  border-radius: 18px;

  padding: 35px;

  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.4);

  transition: 0.3s;

  &:hover {
    transform: translateY(-5px);
  }
`;

/* TITLE */
export const AuthTitle1 = styled.h2`
  text-align: center;

  margin-bottom: 25px;

  font-size: 32px;

  color: #60a5fa;

  font-weight: 800;
`;

/* INPUT */
export const AuthInput1 = styled.input`
  width: 100%;

  padding: 14px;

  margin-bottom: 15px;

  border-radius: 10px;

  border: 1px solid rgba(255, 255, 255, 0.15);

  background: rgba(255, 255, 255, 0.05);

  color: white;

  outline: none;

  transition: 0.3s;

  font-size: 15px;

  &::placeholder {
    color: #94a3b8;
  }

  &:focus {
    border-color: #3b82f6;

    box-shadow: 0 0 10px rgba(59, 130, 246, 0.4);
  }
`;

/* BUTTON */
export const AuthButton1 = styled.button`
  width: 100%;

  padding: 14px;

  border: none;

  border-radius: 10px;

  background: linear-gradient(
    135deg,
    #3b82f6,
    #2563eb
  );

  color: white;

  font-size: 17px;

  font-weight: 700;

  cursor: pointer;

  transition: 0.3s;

  margin-top: 10px;

  &:hover {
    transform: translateY(-2px);

    box-shadow: 0 10px 25px rgba(59, 130, 246, 0.4);
  }

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
`;

/* SWITCH LINK */
export const AuthSwitch1 = styled(Link)`
  display: block;

  text-align: center;

  margin-top: 15px;

  color: #cbd5e1;

  text-decoration: none;

  font-size: 14px;

  transition: 0.3s;

  &:hover {
    color: #60a5fa;
  }
`;