import styled from "styled-components";

/* MAIN */
export const Container = styled.div`
  display: flex;
  height: 100vh;
  background: #0b1220;
  color: white;
`;

/* SIDEBAR */
export const Sidebar = styled.div`
  width: 300px;
  margin-left: 270px;
  background: #111827;
  padding: 20px;
  overflow-y: auto;
`;

export const Title = styled.h2`
  margin-bottom: 20px;
  color: #60a5fa;
`;

export const List = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
`;

export const Item = styled.div`
  padding: 12px;
  border-radius: 10px;
  cursor: pointer;
  transition: 0.2s;
  border: 1px solid rgba(255,255,255,0.1);

  &:hover {
    background: #1f2937;
  }
`;

/* MESSAGE BOX */
export const MessageBox = styled.div`
  flex: 1;
  padding: 30px;
`;

export const Button = styled.button`
  padding: 10px 15px;
  border: none;
  border-radius: 8px;
  color: white;
  cursor: pointer;
`;

export const SmallText = styled.div`
  font-size: 12px;
  color: #9ca3af;
`;