import styled from "styled-components";

/* MAIN FOOTER */

export const FooterContainer = styled.footer`
  background: #0b1220;

  color: #cbd5e1;

  padding: 60px 80px 20px;

  border-top: 1px solid rgba(255,255,255,0.05);

  @media (max-width: 768px) {
    padding: 40px 20px;
  }
`;

/* GRID */

export const FooterGrid = styled.div`
  display: grid;

  grid-template-columns: repeat(4, 1fr);

  gap: 40px;

  margin-bottom: 40px;

  @media (max-width: 900px) {
    grid-template-columns: repeat(2, 1fr);
  }

  @media (max-width: 600px) {
    grid-template-columns: 1fr;
  }
`;

/* COLUMN */

export const Column = styled.div`
  p {
    font-size: 14px;

    line-height: 1.6;

    color: #94a3b8;
  }
`;

/* TITLE */

export const Title = styled.h3`
  color: #3b82f6;

  margin-bottom: 15px;

  font-size: 18px;
`;

/* LINKS */

export const LinkItem = styled.div`
  margin-bottom: 10px;

  font-size: 14px;

  color: #cbd5e1;

  cursor: pointer;

  transition: 0.2s;

  &:hover {
    color: #60a5fa;
    transform: translateX(4px);
  }
`;

/* BOTTOM */

export const Bottom = styled.div`
  text-align: center;

  padding-top: 20px;

  border-top: 1px solid rgba(255,255,255,0.05);

  font-size: 13px;

  color: #64748b;
`;