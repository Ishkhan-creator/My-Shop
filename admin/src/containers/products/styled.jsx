import styled from "styled-components";

/* ================= PAGE ================= */

export const Page = styled.div`
  display: flex;
  width: 100%;
  min-height: 100vh;
  background: #0b1220;
`;

/* ================= MAIN ================= */

export const Main = styled.div`
  flex: 1;
  padding: 28px;
  margin-left: 270px;
  min-height: 100vh;
  background: #0b1220;
  color: white;
`;

/* ================= HEADER ================= */

export const Header = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 25px;
`;

export const Title = styled.h1`
  font-size: 28px;
  font-weight: 800;
`;

export const Right = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
`;

export const Search = styled.input`
  width: 260px;
  padding: 10px 14px;
  border-radius: 12px;
  border: 1px solid rgba(255,255,255,0.1);
  background: rgba(255,255,255,0.05);
  color: white;
  outline: none;

  &:focus {
    border-color: #3b82f6;
  }
`;

/* ================= BUTTONS ================= */

export const AddBtn = styled.button`
  padding: 10px 16px;
  background: #3b82f6;
  color: white;
  border: none;
  border-radius: 12px;
  font-weight: 600;
  cursor: pointer;

  transition: 0.3s;

  &:hover {
    background: #2563eb;
    transform: translateY(-2px);
  }
`;

export const Delete = styled.button`
  background: #ef4444;
  color: white;
  border: none;
  padding: 7px 12px;
  border-radius: 10px;
  cursor: pointer;

  &:hover {
    background: #dc2626;
  }
`;

export const EditBtn = styled.button`
  background: #22c55e;
  color: white;
  border: none;
  padding: 7px 12px;
  border-radius: 10px;
  cursor: pointer;

  &:hover {
    background: #16a34a;
  }
`;

export const Actions = styled.div`
  display: flex;
  gap: 8px;
`;

/* ================= STATS ================= */

export const Stats = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 18px;
  margin-bottom: 25px;

  @media (max-width: 900px) {
    grid-template-columns: 1fr;
  }
`;

export const Card = styled.div`
  background: rgba(255,255,255,0.05);
  border: 1px solid rgba(255,255,255,0.08);
  padding: 22px;
  border-radius: 16px;

  transition: 0.3s;

  &:hover {
    transform: translateY(-5px);
    border-color: #3b82f6;
  }

  h4 {
    font-size: 14px;
    opacity: 0.7;
    margin-bottom: 10px;
  }

  h2 {
    font-size: 30px;
    font-weight: 800;
  }
`;

/* ================= TABLE ================= */

export const Table = styled.table`
  width: 100%;
  border-collapse: collapse;

  background: rgba(255,255,255,0.05);
  border: 1px solid rgba(255,255,255,0.08);
  border-radius: 16px;
  overflow: hidden;

  th, td {
    padding: 16px;
    text-align: left;
  }

  th {
    background: rgba(255,255,255,0.06);
    font-size: 13px;
    opacity: 0.7;
  }

  tr {
    border-bottom: 1px solid rgba(255,255,255,0.08);
  }

  tr:hover {
    background: rgba(255,255,255,0.04);
  }
`;

/* ================= PRODUCT ================= */

export const Product = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;

  img {
    width: 45px;
    height: 45px;
    border-radius: 10px;
    object-fit: cover;
  }
`;

/* ================= MODAL ================= */

export const Modal = styled.div`
  position: fixed;
  inset: 0;
  background: rgba(0,0,0,0.6);
  display: flex;
  justify-content: center;
  align-items: center;
`;

export const Box = styled.div`
  width: 420px;
  background: #0f172a;
  border: 1px solid rgba(255,255,255,0.1);
  padding: 25px;
  border-radius: 16px;

  h2 {
    margin-bottom: 15px;
  }

  input, textarea {
    width: 100%;
    padding: 10px;
    margin-top: 10px;
    border-radius: 10px;
    border: 1px solid rgba(255,255,255,0.1);
    background: rgba(255,255,255,0.05);
    color: white;
    outline: none;
  }

  button {
    margin-top: 15px;
    width: 100%;
    padding: 10px;
    border-radius: 10px;
    border: none;
    background: #3b82f6;
    color: white;
    font-weight: 700;
    cursor: pointer;

    &:hover {
      background: #2563eb;
    }
  }
`;