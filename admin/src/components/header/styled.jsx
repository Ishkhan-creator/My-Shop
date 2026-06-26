import { Link } from "react-router-dom";
import styled from "styled-components";

export const Sidebar = styled.div`
  width: 240px;
  height: 100vh;
  background: #0f172a;
  color: white;
  padding: 20px;
  position: fixed;
`;

export const Logo = styled.h2`
  margin-bottom: 30px;
`;

export const Menu = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
`;
export const MenuItem = styled(Link)`
  padding: 10px;
  border-radius: 8px;
  cursor: pointer;
  background: ${({ $active }) => ($active ? "#4f46e5" : "transparent")};

  &:hover {
    background: #1e293b;
  }
`;