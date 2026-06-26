import styled from "styled-components";
import { Link } from "react-router-dom";

/* PAGE */
export const AuthBox = styled.div`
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

/* CARD */
export const AuthContainer = styled.div`
  width: 100%;
  max-width: 420px;

  padding: 35px;

  border-radius: 18px;

  background: rgba(255, 255, 255, 0.08);

  backdrop-filter: blur(15px);

  border: 1px solid rgba(255, 255, 255, 0.1);

  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.4);

  transition: 0.3s;

  &:hover {
    transform: translateY(-5px);
  }
`;

/* TITLE */
export const AuthTitle = styled.h2`
  text-align: center;

  margin-bottom: 25px;

  font-size: 32px;

  font-weight: 800;

  color: #60a5fa;
`;

/* INPUT */
export const AuthInput = styled.input`
  width: 100%;

  padding: 14px;

  margin-bottom: 15px;

  border-radius: 10px;

  border: 1px solid rgba(255, 255, 255, 0.15);

  background: rgba(255, 255, 255, 0.05);

  color: white;

  outline: none;

  font-size: 15px;

  transition: 0.3s;

  &::placeholder {
    color: #94a3b8;
  }

  &:focus {
    border-color: #3b82f6;

    box-shadow: 0 0 10px rgba(59, 130, 246, 0.4);
  }
`;

/* BUTTON */
export const AuthButton = styled.button`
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

/* SWITCH */
export const AuthSwitch = styled(Link)`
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