import styled from "styled-components";
import { Link } from "react-router-dom";

/* TOP BAR */

export const Register = styled.div`
  width: 100%;

  display: flex;
  justify-content: space-between;
  align-items: center;

  padding: 8px 80px;

  background: #111827;

  color: #cbd5e1;

  font-size: 13px;

  border-bottom: 1px solid rgba(255,255,255,0.08);

  @media (max-width: 768px) {
    flex-direction: column;
    gap: 6px;
    padding: 10px 20px;
    text-align: center;
  }
`;

export const LoginLink = styled(Link)`
  color: #60a5fa;
  text-decoration: none;
  font-weight: 600;

  &:hover {
    color: #3b82f6;
  }
`;

/* HEADER */

export const Search = styled.div`
  width: 100%;

  display: flex;
  justify-content: space-between;
  align-items: center;

  padding: 18px 80px;

  background: #ffffff;

  border-bottom: 1px solid #e5e7eb;

  color: black;

  @media (max-width: 900px) {
    flex-direction: column;
    gap: 12px;
    padding: 15px 20px;
  }

  h2 {
    font-size: 22px;
    font-weight: 800;
  }
`;

/* BLOCK */

export const Block = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;

  @media (max-width: 768px) {
    width: 100%;
    justify-content: center;
  }
`;

/* INPUT */

export const MyInp = styled.input`
  width: 240px;

  padding: 10px 12px;

  border: 1px solid #d1d5db;

  border-radius: 8px;

  outline: none;

  transition: 0.2s;

  &:focus {
    border-color: #3b82f6;
  }

  @media (max-width: 600px) {
    width: 200px;
  }
`;

/* BUTTON */

export const MyButton = styled.button`
  padding: 10px 14px;

  border: none;

  border-radius: 8px;

  background: #3b82f6;

  color: white;

  cursor: pointer;

  font-weight: 600;

  transition: 0.2s;

  &:hover {
    background: #2563eb;
  }
`;

/* NAV */

export const HoPrAbCo = styled.div`
  width: 100%;

  display: flex;
  gap: 30px;

  padding: 12px 80px;

  background: #f8fafc;

  border-bottom: 1px solid #e5e7eb;

  @media (max-width: 900px) {
    justify-content: center;
    flex-wrap: wrap;
    padding: 12px 20px;
    gap: 15px;
  }
`;

export const H1 = styled(Link)`
  color: #374151;

  text-decoration: none;

  font-weight: 600;

  transition: 0.2s;

  &:hover {
    color: #3b82f6;
  }
`;